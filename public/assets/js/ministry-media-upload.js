/* global window */

(function () {
  const MAX_CONCURRENT = 4;

  /**
   * @param {number} n
   * @param {() => Promise<void>} worker
   */
  async function runPool(n, worker) {
    const queue = [];
    let active = 0;

    return new Promise((resolve, reject) => {
      function next() {
        if (queue.length === 0 && active === 0) {
          resolve();
          return;
        }
        while (active < n && queue.length > 0) {
          const job = queue.shift();
          active += 1;
          job()
            .catch(reject)
            .finally(() => {
              active -= 1;
              next();
            });
        }
      }

      worker((fn) => {
        queue.push(fn);
        next();
      });

      next();
    });
  }

  /**
   * @param {{ csrf: string, ministryId: string, apiUrl: string }} opts
   */
  function init(opts) {
    const csrf = opts.csrf;
    const ministryId = opts.ministryId;
    const apiUrl = opts.apiUrl || '/api/admin/activities.php';
    const uploadBtn = document.getElementById('ministry-media-upload-btn');
    const saveBatchBtn = document.getElementById('ministry-media-save-batch-btn');
    const fileInput = document.getElementById('ministry-media-files');
    const statusEl = document.getElementById('ministry-media-pending-status');

  /** @type {Array<{ publicId: string, resourceType: string, width: number, height: number, caption: string, altText: string, sortOrder: number }>} */
    let pending = [];

    function setStatus(msg, isError) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.textContent = msg;
      statusEl.classList.toggle('admin-upload-status--error', !!isError);
    }

    function syncBatchButton() {
      if (saveBatchBtn) {
        saveBatchBtn.hidden = pending.length === 0;
      }
    }

    async function uploadOne(file) {
      if (!window.LovefeastUpload) {
        throw new Error('upload_unavailable');
      }
      const guessedType = file.type && file.type.startsWith('video/') ? 'video' : 'image';
      const result = await window.LovefeastUpload.uploadToCloudinary({
        presetKey: 'ministries',
        file,
        resourceType: guessedType,
        csrf
      });
      const resourceType = (result.resource_type === 'video' || result.resource_type === 'image')
        ? result.resource_type
        : guessedType;
      const width = result.width || (resourceType === 'video' ? 1280 : 600);
      const height = result.height || (resourceType === 'video' ? 720 : 338);
      return {
        publicId: result.public_id,
        resourceType: resourceType,
        width,
        height,
        caption: '',
        altText: '',
        sortOrder: pending.length
      };
    }

    uploadBtn?.addEventListener('click', async () => {
      const files = fileInput && fileInput.files ? Array.from(fileInput.files) : [];
      if (!files.length) {
        setStatus('Choose one or more files.', true);
        return;
      }

      uploadBtn.disabled = true;
      setStatus('Uploading to Cloudinary…');

      try {
        await runPool(MAX_CONCURRENT, (enqueue) => {
          files.forEach((file) => {
            enqueue(async () => {
              const item = await uploadOne(file);
              pending.push(item);
              setStatus(pending.length + ' file(s) ready to save.');
              syncBatchButton();
            });
          });
        });
      } catch (e) {
        setStatus((e && e.message) ? String(e.message) : 'Upload failed.', true);
      } finally {
        uploadBtn.disabled = false;
        if (fileInput) fileInput.value = '';
      }
    });

    saveBatchBtn?.addEventListener('click', async () => {
      if (!pending.length) return;

      saveBatchBtn.disabled = true;
      const chunks = [];
      for (let i = 0; i < pending.length; i += 50) {
        chunks.push(pending.slice(i, i + 50));
      }

      try {
        let saved = 0;
        for (const chunk of chunks) {
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              'X-CSRF-Token': csrf
            },
            body: JSON.stringify({
              action: 'batchCreateMediaItems',
              ministryId,
              items: chunk
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            pending = pending.slice(saved);
            syncBatchButton();
            const partial = saved > 0
              ? saved + ' item(s) saved; remaining failed — retry save.'
              : (data.error || 'Save batch failed.');
            setStatus(partial, true);
            return;
          }
          saved += chunk.length;
        }
        pending = [];
        syncBatchButton();
        window.location.reload();
      } finally {
        saveBatchBtn.disabled = false;
      }
    });

    syncBatchButton();
  }

  window.MinistryMediaUpload = { init, MAX_CONCURRENT };
})();