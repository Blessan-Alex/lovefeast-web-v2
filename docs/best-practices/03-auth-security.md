# Agent Specification: Authentication & Security Layer (PHP / Plesk IIS — 80/20 Pragmatic Blueprint)

**Phase 3 — admin boundary.** Public event, resource, and activities pages are **read-mostly**. **Registration** (`public/api/register.php`) and **unsubscribe** (`public/unsubscribe.php`) are controlled **blind writes**. Only **`public/admin/*`** pages and **`public/api/admin/*`** endpoints require an authenticated admin session—except the single public login endpoint in §5 (`POST /api/admin/login.php`).

Applies to event admin ([`05-admin-events.md`](../plans/05-admin-events.md)), resources ([`07-resources.md`](../plans/07-resources.md)), activities ([`09-ministries-activities.md`](../plans/09-ministries-activities.md)), and CRM/outreach ([`11-crm-outreach.md`](../plans/11-crm-outreach.md)) whenever those plans touch auth, CSRF, rate limits, or public writes.

**Authority (CRITICAL):** On **admin authentication, sessions, CSRF, rate limits, and public write safety**, **this document wins** over any legacy Google OAuth / `ADMIN_ALLOWED_EMAILS` / `oauth-callback.php` / `login-backup.php` wording elsewhere. Keep [`TECH-STACK.md`](../TECH-STACK.md), [`00-architecture.md`](../plans/00-architecture.md), and [`00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md) aligned with this file. Database schema and registration SQL defer to [`02-database-mysql.md`](02-database-mysql.md).

**Forbidden in implementations citing this doc:** Auth.js, next-auth, JWT/custom encrypted cookie sessions, Next.js `middleware.ts`, Edge middleware, npm `server-only`, `NEXT_PUBLIC_*` secret patterns, `src/actions/*`, Zod, Google OAuth admin login, `oauth-callback.php`, `login-backup.php`, `ADMIN_USERNAMES` multi-user arrays, public admin sign-up, or MySQL admin user tables for IMP-04.

---

## 1. Core Security Philosophy (The 80/20 Rule)

Agents apply the **20% of controls that eliminate most real-world risk** on shared Plesk IIS hosting—zero third-party auth SDKs, zero DB user/session tables, and minimal moving parts.

| Control | Rule |
|---------|------|
| **Admin login** | **One single admin account:** `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH` (`password_hash(..., PASSWORD_DEFAULT)`) in `private/env.local.php` — never plain text in git or `httpdocs` |
| **No public sign-up** | No user management UI; credentials change only by editing `private/env.local.php` |
| **Session model** | Native **server-side PHP sessions** stored in `private/sessions/` (when writable) with an opaque session ID cookie (`HttpOnly`, `Secure`, `SameSite=Lax`) |
| **Secrets isolation** | `lib/`, `private/`, `templates/` stay outside `httpdocs`; deploy **only** `public/*` → Plesk `httpdocs` |
| **Defense in depth** | Three gates (§5): admin HTML guard, admin API guard, CSRF on every POST mutation |
| **Blind public writes** | Registration API never returns member PII or signals whether a phone already existed |

---

## 2. Exposure, Headers & Environment Keys

| Mechanism | Target | Agent directive |
|-----------|--------|-----------------|
| **Web root boundary** | Deploy | Only `public/*` in `httpdocs`; PHP entry scripts `require` `../lib/`, `../private/`, `../templates/` (or `_lib`/`_private`/`_templates` blocked via `<hiddenSegments>` in `web.config`) |
| **Config** | `private/env.local.php` | All secrets; loaded only via `private/config.php` |
| **Client JS** | `public/assets/js/` | Never embed DB creds, `AUTH_SECRET`, `R2_SECRET_ACCESS_KEY`, or password hash |
| **HTML output** | `e()` in `lib/bootstrap.php` | Escape **all** dynamic HTML in templates |
| **Rich text (admin)** | `lib/sanitize.php` | Server-side UTF-8 `DOMDocument` allowlist sanitizer for admin `resources.content` only |
| **Security headers** | `public/web.config` | `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`; HSTS on canonical HTTPS host |
| **Admin cache control** | `assertAdmin()` & `login.php` | Send `Cache-Control: no-store, private` on all admin pages, admin APIs, and `public/admin/login.php` (prevents shared-PC leaks and stale login CSRF tokens); emit `<meta name="robots" content="noindex,nofollow">` on all admin HTML |
| **Error masking** | All endpoints | `display_errors` off in production; generic errors to client; log details server-side |

### Required environment keys (`private/env.local.php`)

| Key | Purpose |
|-----|---------|
| `AUTH_SECRET` | HMAC key for unsubscribe links and `auth_sig` session binding (32+ random bytes) |
| `ADMIN_USERNAME` | Single lowercase admin username string (e.g. `'lovefeast-admin'`) |
| `ADMIN_PASSWORD_HASH` | `password_hash(..., PASSWORD_DEFAULT)` output for that admin account |
| `APP_URL` | Canonical base URL, e.g. `https://lovefeast.in` |

**Fail-closed rule (never crash public pages):** Do **not** throw a fatal error in `private/config.php` if admin keys are empty (that would take down `/` and break IMP-01–03). Instead, `lib/auth.php` fails closed—refusing all logins and invalidating all admin sessions whenever `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, or `AUTH_SECRET` is empty.

### Frozen admin login field `name`s (IMP-17 lock)

Do **not** rename on `public/admin/login.php` or `POST /api/admin/login.php`:

| `name` | Notes |
|--------|-------|
| `username` | Normalized server-side: `strtolower(trim())`; max 64 chars |
| `password` | Reject if empty or longer than 128 bytes before calling `password_verify()` |
| `_csrf` | CSRF token (form field or `X-CSRF-Token` header) |

---

## 3. Admin Authentication Architecture (`lib/auth.php`)

All admin auth logic lives in **`lib/auth.php`**. No third-party auth SDK.

### `startSecureSession()`

Call before any session read/write on admin or auth endpoints.

| Setting | Value | Note |
|---------|-------|------|
| `session.save_path` | `private/sessions/` (if directory exists and is writable) | Prevents GoDaddy Windows shared-temp GC from wiping active sessions after 24 minutes |
| `session.use_strict_mode` | `1` | Rejects uninitialized/attacker-supplied session IDs |
| `session.gc_maxlifetime` | `28800` | Matches 8-hour idle limit |
| Cookie `httponly` | `true` | Blocks JS access |
| Cookie `secure` | `true` when `isHttps()` | IIS-safe check: `($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off'` |
| Cookie `samesite` | `Lax` | Blocks cross-site POST CSRF while letting volunteers open bookmarked admin links |
| Expiry enforcement | **8h idle / 24h absolute** | Enforced explicitly in PHP via `$_SESSION['last_activity']` and `$_SESSION['login_at']` |

*(Add `private/sessions/*` and `!private/sessions/.gitkeep` to `.gitignore`.)*

### Shared session check: `currentAdmin()` & `assertAdmin()`

Both `public/admin/login.php` and `assertAdmin()` call `currentAdmin()` so expired or rotated sessions never trigger redirect loops.

```php
function adminAuthSignature(string $username, string $hash, string $secret): string {
    return hash_hmac('sha256', $username . ':' . $hash, $secret);
}

function currentAdmin(): ?string {
    startSecureSession();

    $expectedUser = strtolower(trim((string) config('ADMIN_USERNAME', '')));
    $expectedHash = (string) config('ADMIN_PASSWORD_HASH', '');
    $secret       = (string) config('AUTH_SECRET', '');
    if ($expectedUser === '' || $expectedHash === '' || $secret === '') {
        return null;
    }

    $now     = time();
    $user    = strtolower((string) ($_SESSION['admin_username'] ?? ''));
    $loginAt = (int) ($_SESSION['login_at'] ?? 0);
    $lastAct = (int) ($_SESSION['last_activity'] ?? 0);

    if ($user === '' || $loginAt === 0 || ($now - $lastAct) > 28800 || ($now - $loginAt) > 86400) {
        return null;
    }

    $expectedSig = adminAuthSignature($expectedUser, $expectedHash, $secret);
    $userOk      = hash_equals($expectedUser, $user);
    $sigOk       = hash_equals($expectedSig, (string) ($_SESSION['auth_sig'] ?? ''));

    if (!$userOk || !$sigOk) {
        return null;
    }

    $_SESSION['last_activity'] = $now;
    return $expectedUser;
}

function assertAdmin(bool $json = false): string {
    $username = currentAdmin();
    header('Cache-Control: no-store, private');

    if ($username === null) {
        $_SESSION = [];
        if ($json) {
            http_response_code(401);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Unauthorized']);
            exit;
        }
        header('Location: /admin/login.php', true, 303);
        exit;
    }

    return $username;
}
```

**Instant revocation (zero DB required):** Changing or clearing `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, or `AUTH_SECRET` in `private/env.local.php` invalidates all active admin sessions on the very next request.

### Admin login (`public/admin/login.php` + `public/api/admin/login.php`)

**HTML (`public/admin/login.php`):**
- Send `Cache-Control: no-store, private` and `<meta name="robots" content="noindex,nofollow">`.
- Call `if (currentAdmin() !== null) { header('Location: /admin/', true, 303); exit; }` (safe—no redirect loop).
- Render form with `username`, `password`, and hidden `_csrf` posting to `/api/admin/login.php`.

**API (`public/api/admin/login.php`):**
1. **POST only** (`405` on GET); send `Cache-Control: no-store, private`.
2. Detect response mode: `$wantsJson` is true if `Accept` or `Content-Type` contains `application/json`; parse unified `$input` from JSON or `$_POST`.
3. Verify **CSRF** (`403` on failure).
4. Check MySQL IP **rate limit** read-only via `isRateLimited('login:' . clientIp(), 5)` (§4) → if exceeded, return **429** (JSON or `303` redirect to `/admin/login.php?error=rate_limited`).
5. Read config `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`. If any is empty, fail closed with generic error (`401` JSON or `303` redirect).
6. Normalize `$username = strtolower(trim((string) ($input['username'] ?? '')))` and `$password = (string) ($input['password'] ?? '')`. Reject immediately if `$username === '' || strlen($username) > 64 || $password === '' || strlen($password) > 128` (prevents bcrypt/Argon2 CPU DoS).
7. **Constant-time check (no dummy hash needed):**
   ```php
   $userOk = hash_equals($expectedUser, $username);
   $passOk = password_verify($password, $expectedHash);
   if (!$userOk || !$passOk) { ... }
   ```
   *(Running both lines unconditionally avoids timing leaks without maintaining a dummy hash.)*
8. **On failure:** Call `recordRateLimitHit('login:' . clientIp(), 900)` and return identical error **`Invalid username or password.`** (`401` JSON if `$wantsJson`, else `303` redirect to `/admin/login.php?error=invalid`).
9. **On success:**
   - Call `clearRateLimit('login:' . clientIp())`.
   - Call `session_regenerate_id(true)`.
   - Rotate `$_SESSION['csrf_token'] = bin2hex(random_bytes(32))`.
   - Set `$_SESSION['admin_username'] = $expectedUser`, `$_SESSION['auth_sig'] = adminAuthSignature($expectedUser, $expectedHash, $secret)`, `$_SESSION['login_at'] = time()`, `$_SESSION['last_activity'] = time()`.
   - Return `200 { "ok": true }` if `$wantsJson`, else `303` redirect to `/admin/`.

### CSRF (`csrfToken()` & `verifyCsrf()`)

- Generate once per session: `$_SESSION['csrf_token'] ??= bin2hex(random_bytes(32))` (rotate on login).
- `verifyCsrf(bool $json = false)`: read token from `$_POST['_csrf']` **or** `$_SERVER['HTTP_X_CSRF_TOKEN']` (for JSON `fetch()` endpoints like `sign-r2.php`, `activities.php`, `notify.php`); compare via `hash_equals()`.
- On failure: **403** (`{ "error": "Invalid CSRF token" }` or HTML error).
- **Required on:** all admin HTML forms, `login.php`, `logout.php`, and every `public/api/admin/*.php` POST mutation.

### Logout (`public/api/admin/logout.php`)

- **GET** → **405** Method Not Allowed.
- **POST** + `verifyCsrf()` → clear `$_SESSION = []`, expire the session cookie using the **exact same** `path`, `secure`, `httponly`, and `samesite` options as `startSecureSession()`, call `session_destroy()`, then `303` redirect to `/admin/login.php` (or `200 { "ok": true }` if JSON requested).

### HMAC helpers (`AUTH_SECRET`)

- **Unsubscribe links:** Sign `base64url($memberId . '.' .$expiresTs)` with `hash_hmac('sha256', ..., config('AUTH_SECRET'))`; verify with `hash_equals()` and expiry check (90 days).

---

## 4. Rate Limiting (`lib/ratelimit.php` + `rate_limits` table)

**Must use MySQL-backed IP buckets** (`rate_limits` table in [`02-database-mysql.md`](02-database-mysql.md)) — never PHP session counters.

| Use case | `bucket_key` pattern | Limit | Behavior |
|----------|----------------------|-------|----------|
| Admin login | `login:{ip}` | **5 failed attempts / 15 min** (900s) | Read-only check before verify; increment **on failure only**; clear on success; **429** when exceeded |
| Public registration | `register:{ip}` | **10 attempts / 1 hour** (3600s) | Atomic check-and-increment; **429** when exceeded |

- **IP source:** `$_SERVER['REMOTE_ADDR']` only. Do **not** trust `X-Forwarded-For` on shared Plesk IIS unless operations explicitly configure a trusted reverse proxy.

**Helpers in `lib/ratelimit.php`:**

- `isRateLimited(string $bucketKey, int $maxAttempts): bool` — read-only check where `reset_at >= UTC_TIMESTAMP()` and `attempts >= $maxAttempts`
- `recordRateLimitHit(string $bucketKey, int $windowSec): int` — atomic `ON DUPLICATE KEY UPDATE` upsert from `02-database-mysql.md` §3.5 + opportunistic expired-row cleanup
- `clearRateLimit(string $bucketKey): void` — `DELETE FROM rate_limits WHERE bucket_key = ?`

---

## 5. Route-Level Access Control Map

### Gate A — Admin pages

| Path | Auth |
|------|------|
| `/admin/login.php` | **Public** (`Cache-Control: no-store`; redirects to `/admin/` only when `currentAdmin() !== null`) |
| `/admin/index.php`, `/admin/events.php`, `/admin/media.php`, `/admin/members.php`, `/admin/resources.php`, `/admin/ministries.php`, `/admin/ministry-edit.php`, `/admin/invites.php` | **`assertAdmin(false)`** on line 1 before any output |

### Gate B — Admin API

| Path | Method & Auth |
|------|---------------|
| `public/api/admin/login.php` | **POST** — public; CSRF + IP rate limit (`405` on GET) |
| `public/api/admin/logout.php` | **POST** — CSRF only (`405` on GET) |
| `public/api/admin/health-db.php` | **GET** — `assertAdmin(true)` |
| `sign-r2.php`, `events.php`, `media.php`, `members.php`, `resources.php`, `activities.php`, `notify.php` | **POST** — `assertAdmin(true)` on line 1 + `verifyCsrf(true)` |
| `export-registrants.php` (optional) | **GET** — `assertAdmin(false)` + `Cache-Control: no-store` |

**Never ship:** `oauth-callback.php`, `login-backup.php`.

### Gate C — Public write endpoints

| Path | Method & Controls |
|------|-------------------|
| `public/api/register.php` | **POST only** (`405` on GET); unified JSON/form parse; honeypot; IP rate limit (`429`); `lib/validators.php`; blind JSON (§6) |
| `public/unsubscribe.php` | **GET** verifies HMAC + renders confirm form (zero DB writes, scanner-safe); **POST** verifies HMAC (supports RFC 8058) + sets `members.unsubscribed_at = UTC_TIMESTAMP()` |

---

## 6. Database & Public Form Security Measures

Cross-reference [`02-database-mysql.md`](02-database-mysql.md) §3 for exact PDO queries.

1. **Blind registration response:** `public/api/register.php` returns only `{ "success": true, "message": "Registration confirmed!", "code": "REGISTERED" }` — zero PII, zero duplicate-phone signal.
2. **Honeypot (`church_fax_number`):** Checked on unified JSON/form `$input` before any DB query; non-empty returns the exact same blind `200` JSON with zero DB writes.
3. **Table isolation:** Public pages never `SELECT` `members` or `event_registrations`. Event registration requires `events.status = 'UPCOMING' AND events.is_registration_open = 1`.
4. **Required email (public only), non-destructive upsert & post-commit mail:**
   - **Cross-phone email collision:** If the submitted email is already on a **different** `members.phone`, return generic **400** before TX (validators) or roll back in-TX with the same body (`code: "registration_conflict"`). User-facing copy (locked, zero PII): *"Could not complete registration. Please verify your phone and email or contact us."* — **never** reveal which phone owns the email. See [`05-admin-events.md`](../plans/05-admin-events.md) §2.3–2.4.
   - **Same phone, new event:** Fill blank `full_name` / `first_referral_source` only; on `$isNew === true` may **UPDATE** `members.email` when submission differs (after uniqueness checks). **Same event** duplicate (`$isNew === false`): do not change stored `email`. Never downgrade `lifecycle_stage`.
   - Commit MySQL **before** Resend; send confirmation only on `$isNew` (`rowCount === 1`), non-empty post-TX `email`, and `unsubscribed_at IS NULL` (to the authoritative stored address after any UPDATE).

5. **Registration conflict copy:** The **400** paths above must use the same generic message — no field-level errors, no "email taken", no phone hints — consistent with blind registration anti-enumeration (item 1).

---

## 7. Interaction with Media & Mail Security

- **R2 presign (`sign-r2.php`):** `assertAdmin(true)` + `verifyCsrf(true)`; whitelist `presetKey` (`events` \| `resources` \| `activities`), validate `contentType` / `fileSize` server-side, return presigned **PUT** URL + required headers — **upload bytes** go from admin JS directly to R2, not through PHP (`$_FILES` empty on sign/save). Authoritative spec: [`13-media-r2/03-php-r2-pipeline.md`](../plans/13-media-r2/03-php-r2-pipeline.md).
- **Bulk email (`notify.php`):** Call **`session_write_close()`** immediately after `assertAdmin(true)` + `verifyCsrf(true)` and acquire `GET_LOCK('lovefeast_notify', 0)` before Brevo `messageVersions` HTTP batches.

---

## 8. Manual Setup Checklist (Human)

1. Generate `AUTH_SECRET`: `php -r "echo bin2hex(random_bytes(32));"`
2. Generate `ADMIN_PASSWORD_HASH` **on target PHP 8.2+**: `php -r "echo password_hash('your-strong-password', PASSWORD_DEFAULT);"`
3. Set `ADMIN_USERNAME` (lowercase string), `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, and `APP_URL` in `private/env.local.php`.
4. Ensure `private/sessions/` exists and is writable by the Plesk IIS PHP worker (gitignored).
5. Test login, logout, and hash rotation on canonical `https://lovefeast.in` before go-live; share credentials securely (never in a public group chat) and rotate the hash if ever exposed.

---

## 9. Agent Verification Checklist (IMP-04 Definition of Done)

1. [ ] Unauthenticated `GET /admin/` redirects (`303`) to `/admin/login.php`; `login.php` and authenticated admin responses send `Cache-Control: no-store, private` and `<meta name="robots" content="noindex,nofollow">`
2. [ ] Unauthenticated `POST /api/admin/sign-r2.php` and `GET /api/admin/health-db.php` return **401 JSON**
3. [ ] `GET /api/admin/logout.php` and `GET /api/admin/login.php` return **405**; POST without valid CSRF (`_csrf` or `X-CSRF-Token`) returns **403**
4. [ ] Matching `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH` logs in and reaches `/admin/`; wrong username, wrong password, or password over 128 bytes all return identical **`Invalid username or password.`**
5. [ ] 6th failed login attempt within 15 min from same IP returns **429** (`rate_limits`); a successful login clears that IP's failure counter
6. [ ] Changing or clearing `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, or `AUTH_SECRET` immediately logs out active sessions on the next request **without** a redirect loop on `/admin/login.php`
7. [ ] Empty admin keys fail closed on `/admin/` while public `/` continues returning HTTP `200`
8. [ ] Zero `oauth-callback.php` or `login-backup.php` files in repo; `templates/` unreachable over HTTP; `php -l` passes on all auth files

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Migrated from Auth.js/Edge middleware to PHP sessions, CSRF, MySQL rate limits |
| 2026-12-01 | Replaced Google OAuth + backup login with username + password (`POST /api/admin/login.php`) |
| 2026-12-02 | Simplified to single `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH` (dropped `ADMIN_USERNAMES` array and dummy hash via unconditional `hash_equals` + `password_verify`); declared explicit override over legacy OAuth mentions; added shared `currentAdmin()` (no redirect loop); scoped fail-closed to `lib/auth.php`; split `lib/ratelimit.php` read/hit/clear + 128-byte password cap; added `Cache-Control: no-store` on `login.php`, PRG vs JSON login responses, and `private/sessions/` save path for IIS GC safety |
| 2026-12-01 | §6: `registration_conflict` generic 400 (no PII); new-event email UPDATE + Resend to post-TX email; public-only required email |
| 2026-12-02 | Ministry admin: `ministries.php`, `ministry-edit.php`; API `ministries.php`; sign preset `ministries` |

---

*Database registration patterns: [`02-database-mysql.md`](02-database-mysql.md). Implementation wave: IMP-04 in [`00-implementation-waves-php.md`](../plans/00-implementation-waves-php.md).*