/* global window */

(function () {
  const MAX_IMAGE_VIDEO_BYTES = 10 * 1024 * 1024;
  const MAX_PDF_BYTES = 8 * 1024 * 1024;
  const MAX_EDGE_PX = 2560;
  const IMAGE_QUALITY = 0.88;

  function isImageMime(mime) {
    return typeof mime === 'string' && mime.startsWith('image/');
  }

  function isPdfMime(mime) {
    return mime === 'application/pdf';
  }

  function isVideoMime(mime) {
    return typeof mime === 'string' && mime.startsWith('video/');
  }

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('image_load_failed'));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, mime) {
    return new Promise((resolve, reject) => {
      const outMime = mime === 'image/webp' ? 'image/webp' : 'image/jpeg';
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('canvas_export_failed'));
            return;
          }
          resolve(blob);
        },
        outMime,
        IMAGE_QUALITY
      );
    });
  }

  async function prepareImageBlobForUpload(file) {
    if (!isImageMime(file.type)) {
      throw new Error('not_an_image');
    }

    const img = await loadImageFromFile(file);
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const maxEdge = Math.max(w, h);
    const scale = maxEdge > MAX_EDGE_PX ? MAX_EDGE_PX / maxEdge : 1;
    const cw = Math.round(w * scale);
    const ch = Math.round(h * scale);
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('canvas_unavailable');
    }
    ctx.drawImage(img, 0, 0, cw, ch);
    const preferWebp = file.type === 'image/webp';
    let blob = await canvasToBlob(canvas, preferWebp ? 'image/webp' : 'image/jpeg');

    if (blob.size > MAX_IMAGE_VIDEO_BYTES) {
      throw new Error('file_too_large');
    }

    return blob;
  }

  async function prepareFileForUpload(file, resourceType, presetKey) {
    const mime = file.type || '';

    if (resourceType === 'video' || isVideoMime(mime)) {
      if (!isVideoMime(mime)) {
        throw new Error('unsupported_file_type');
      }
      if (file.size > MAX_IMAGE_VIDEO_BYTES) {
        throw new Error('file_too_large');
      }
      return file;
    }

    if (isPdfMime(mime) || resourceType === 'raw') {
      if (presetKey !== 'resources') {
        throw new Error('pdf_wrong_preset');
      }
      if (file.size > MAX_PDF_BYTES) {
        throw new Error('file_too_large');
      }
      return file;
    }

    if (isImageMime(mime) || resourceType === 'image') {
      return prepareImageBlobForUpload(file);
    }

    throw new Error('unsupported_file_type');
  }

  function signUpload(presetKey, csrf) {
    return fetch('/api/admin/sign-cloudinary.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-CSRF-Token': csrf
      },
      body: JSON.stringify({ presetKey })
    }).then(async (res) => {
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || 'sign_failed');
        err.status = res.status;
        throw err;
      }
      return data;
    });
  }

  function xhrUpload(cloudName, resourceType, formData, onProgress) {
    return new Promise((resolve, reject) => {
      const url = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/upload`;
      const xhr = new XMLHttpRequest();
      xhr.open('POST', url, true);
      xhr.responseType = 'json';

      xhr.upload.onprogress = (evt) => {
        if (typeof onProgress === 'function' && evt.lengthComputable) {
          onProgress(evt.loaded / evt.total);
        }
      };

      xhr.onload = () => {
        const body = xhr.response;
        if (xhr.status >= 200 && xhr.status < 300 && body && body.public_id) {
          resolve(body);
          return;
        }
        reject(new Error('upload_failed'));
      };

      xhr.onerror = () => reject(new Error('upload_network_error'));
      xhr.send(formData);
    });
  }

  /**
   * @param {{ presetKey: string, file: File, resourceType: string, csrf: string, onProgress?: (ratio: number) => void }} opts
   */
  async function uploadToCloudinary(opts) {
    const { presetKey, file, resourceType, csrf, onProgress } = opts;
    const uploadType = resourceType === 'video' ? 'video' : 'image';
    const blob = await prepareFileForUpload(file, resourceType, presetKey);
    const sign = await signUpload(presetKey, csrf);

    const formData = new FormData();
    const uploadName = blob instanceof File ? blob.name : file.name || 'upload';
    formData.append('file', blob, uploadName);
    formData.append('api_key', sign.apiKey);
    formData.append('timestamp', String(sign.timestamp));
    formData.append('signature', sign.signature);
    formData.append('folder', sign.folder);
    formData.append('upload_preset', sign.uploadPreset);

    const result = await xhrUpload(sign.cloudName, uploadType, formData, onProgress);

    return {
      public_id: result.public_id,
      resource_type: result.resource_type || uploadType,
      width: result.width,
      height: result.height
    };
  }

  /**
   * @param {HTMLElement} root
   * @param {{ csrf: string, slotScope: string, slotKey: string, presetKey: string, resourceType: string }} config
   */
  function bindMediaSlot(root, config) {
    const fileInput = root.querySelector('[data-lf-file]');
    const uploadBtn = root.querySelector('[data-lf-upload]');
    const saveBtn = root.querySelector('[data-lf-save]');
    const progressBar = root.querySelector('[data-lf-progress]');
    const progressFill = root.querySelector('[data-lf-progress-fill]');
    const statusEl = root.querySelector('[data-lf-status]');
    const publicIdEl = root.querySelector('[data-lf-public-id]');
    const altInput = root.querySelector('[data-lf-alt]');

    let lastUpload = null;

    function setStatus(msg, isError) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.textContent = msg;
      statusEl.classList.toggle('admin-upload-status--error', !!isError);
    }

    function setProgress(ratio) {
      if (!progressBar || !progressFill) return;
      progressBar.hidden = false;
      const pct = Math.min(100, Math.round(ratio * 100));
      progressFill.style.width = pct + '%';
      if (pct >= 100) {
        setTimeout(() => {
          progressBar.hidden = true;
          progressFill.style.width = '0%';
        }, 400);
      }
    }

    async function runUpload() {
      const file = fileInput && fileInput.files && fileInput.files[0];
      if (!file) {
        setStatus('Choose a file first.', true);
        return;
      }
      if (uploadBtn) uploadBtn.disabled = true;
      setStatus('Uploading…');
      try {
        lastUpload = await uploadToCloudinary({
          presetKey: config.presetKey,
          file,
          resourceType: config.resourceType,
          csrf: config.csrf,
          onProgress: setProgress
        });
        if (publicIdEl) {
          publicIdEl.textContent = lastUpload.public_id;
        }
        setStatus('Upload complete. Save slot to persist.');
      } catch (e) {
        const code = e && e.message ? e.message : 'upload_failed';
        setStatus(code.replace(/_/g, ' '), true);
        lastUpload = null;
      } finally {
        if (uploadBtn) uploadBtn.disabled = false;
      }
    }

    async function saveSlot() {
      const publicId = lastUpload
        ? lastUpload.public_id
        : publicIdEl && publicIdEl.dataset.current
          ? publicIdEl.dataset.current
          : '';
      if (!publicId) {
        setStatus('Upload a file or keep existing public_id before save.', true);
        return;
      }
      const resourceType = lastUpload
        ? lastUpload.resource_type
        : config.resourceType;
      if (saveBtn) saveBtn.disabled = true;
      setStatus('Saving…');
      try {
        const res = await fetch('/api/admin/media.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-CSRF-Token': config.csrf
          },
          body: JSON.stringify({
            action: 'save',
            slotScope: config.slotScope,
            slotKey: config.slotKey,
            publicId,
            resourceType,
            altText: altInput ? altInput.value.trim() : ''
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          setStatus(data.error || 'Save failed.', true);
          return;
        }
        if (publicIdEl) {
          publicIdEl.textContent = data.publicId || publicId;
          publicIdEl.dataset.current = data.publicId || publicId;
        }
        lastUpload = null;
        setStatus('Slot saved.');
      } catch {
        setStatus('Save failed.', true);
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
    }

    uploadBtn?.addEventListener('click', runUpload);
    saveBtn?.addEventListener('click', saveSlot);
  }

  window.LovefeastUpload = {
    MAX_BYTES: {
      imageVideo: MAX_IMAGE_VIDEO_BYTES,
      pdf: MAX_PDF_BYTES
    },
    prepareImageBlobForUpload,
    uploadToCloudinary,
    bindMediaSlot
  };
})();