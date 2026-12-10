# Membership book vs event registrations (v2)

**Authority chain:** [`../11-crm-outreach.md`](../11-crm-outreach.md) (IMP-13/14 as shipped) and [`../05-admin-events.md`](../05-admin-events.md) (IMP-06/07) describe **today’s** unified `members` + `event_registrations.member_id` model → **this doc** defines the **target** split (product + schema direction) → future code in [`sql/003_membership_registrations_split.sql`](../../sql/003_membership_registrations_split.sql) (not written yet), [`public/api/register.php`](../../public/api/register.php), [`lib/events-admin.php`](../../lib/events-admin.php), [`lib/members-admin.php`](../../lib/members-admin.php), [`lib/outreach-admin.php`](../../lib/outreach-admin.php).

**Goal:** Two separate lists—**church membership book** (manual, optional birthday) and **per-event registrants** (contact snapshot for headcount and re-invites)—without lifecycle stages or auto-adding every signup to the membership directory.

**Not in scope for this doc:** Implementing migrations or PHP changes (phases below are for a later IMP wave).

---

## Problem

The church maintains **two different realities**:

1. **Membership book** — People you count as members of the church. Admins add/edit entries manually. Optional **date of birth** (`DATE`, not required) supports pastoral birthday awareness and optional age-band communication.
2. **Event registrations** — For each event, who signed up (name, phone, email, when). Used for headcount, per-event export, and reaching the same phones/emails for **future** events. At signup time you do **not** need to know if they are a member, visitor, or first-time guest.

**Today’s app merges both:** every public registration creates or reuses a row in `members` and links `event_registrations` via `member_id`. The Members admin becomes a list of everyone who ever registered; `lifecycle_stage` is required in schema and UI but is rarely maintained. Deleting a `members` row would **CASCADE-delete** that person’s registration history ([`sql/001_core.sql`](../../sql/001_core.sql) L127–128).

```mermaid
flowchart LR
  subgraph today [Today]
    Register[register.php]
    M[(members)]
    ER[(event_registrations)]
    Register --> M
    Register --> ER
    ER -->|member_id CASCADE| M
  end
  subgraph target [Target]
    Register2[register.php]
    Book[(members_book)]
    ER2[(event_registrations)]
    Register2 --> ER2
    AdminMembers[admin members] --> Book
    ER2 -.->|no required FK| Book
  end
```

---

## Current implementation

| Area | Behavior | Evidence |
|------|----------|----------|
| Schema | `members` table; `event_registrations.member_id` NOT NULL; `UNIQUE (event_id, member_id)`; FK `ON DELETE CASCADE` on member | [`sql/001_core.sql`](../../sql/001_core.sql) L32–54, L115–128 |
| Public register | `INSERT IGNORE INTO members` with `lifecycle_stage = 'VISITOR_LEAD'`, `source = 'EVENT_REGISTRATION'`; then `INSERT IGNORE INTO event_registrations` | [`public/api/register.php`](../../public/api/register.php) L97–141 |
| Per-event registrant list | `event_registrations` **JOIN** `members`; shows `lifecycle_stage` | [`lib/events-admin.php`](../../lib/events-admin.php) L120–147; [`public/admin/events.php`](../../public/admin/events.php) L161–194 |
| Membership directory | Lists all `members`; filters by lifecycle and “registered for event” | [`lib/members-admin.php`](../../lib/members-admin.php) L17–64; [`public/admin/members.php`](../../public/admin/members.php) |
| Brevo invites | Recipients from `members` only; audiences include lifecycle enums + `UNREGISTERED_FOR_EVENT` (uses `er.member_id`) | [`lib/outreach-admin.php`](../../lib/outreach-admin.php) L26–78; [`lib/validators.php`](../../lib/validators.php) L926–933; [`public/admin/invites.php`](../../public/admin/invites.php) |
| Send log | `email_sends.member_id` → `members` | [`sql/001_core.sql`](../../sql/001_core.sql) L134–147; [`lib/outreach-admin.php`](../../lib/outreach-admin.php) L91–103 |
| Unsubscribe | Updates `members.unsubscribed_at` | [`public/unsubscribe.php`](../../public/unsubscribe.php) L30–34 |

---

## Target model

### `events`

Unchanged ([`sql/001_core.sql`](../../sql/001_core.sql) L11–27).

### `members` → church membership book only

Keep table name **`members`** in MySQL to limit rename churn; **change product meaning** to “membership register,” not “everyone in CRM.”

| Field | Notes |
|-------|--------|
| `id`, `full_name`, `phone`, `email`, `notes` | Manual add/edit; existing uniqueness on phone/email |
| **`date_of_birth`** | `DATE NULL`, **optional** on form—full calendar date when known |
| `whatsapp_opt_in`, consent / `unsubscribed_at` | For membership-list email where applicable |
| ~~`lifecycle_stage`~~ | Remove from admin and validators; deprecate in DB when safe |
| ~~auto `source = EVENT_REGISTRATION`~~ | Public register **must not** insert here |

**Birthdays (membership only):**

- Admin: optional filter or section “birthdays this month” from `date_of_birth`.
- Outreach (lower priority than events): optional `CHURCH_MEMBERS_BIRTHDAY_MONTH` or pastoral list—not required for P0.

**Age-band invites:** derive age from `date_of_birth` where set; registrants without a book entry have no DOB unless added to the book later.

### `event_registrations` → self-contained sign-up rows

| Field | Notes |
|-------|--------|
| `event_id`, `full_name`, `phone`, `email` | Snapshot at registration time |
| `registered_at`, `referral_source`, `headcount`, `status` | Keep existing semantics where useful |
| `member_id` | **Drop as required FK.** Optional nullable link only if admin explicitly ties book ↔ signup (phase 2+) |
| Uniqueness | `UNIQUE (event_id, phone)` — one signup per phone per event |
| Delete member from book | **Must not** delete registration rows |
| Delete event | Keep current product rule: block hard delete when registrants exist on non-draft events ([`public/api/admin/events.php`](../../public/api/admin/events.php) L200–209) |

Public registration stores **consent** on the registration row (or email-only path) if needed for confirmation mail—**without** creating a membership row.

### Outreach priority

| Priority | Audience | Source |
|----------|----------|--------|
| **P0** | Registered for event X; all deduped event contacts (phone/email); registered for A but not B | `event_registrations` |
| **P1** | All membership book with email; age range (from `date_of_birth`); optional birthday month | `members` |
| **Per contact** | Tel / WhatsApp on registrant and member rows; bulk Brevo when configured | UI + [`lib/outreach-admin.php`](../../lib/outreach-admin.php) |

Replace lifecycle-based `NOTIFY_AUDIENCES` ([`lib/validators.php`](../../lib/validators.php) L926–933) with event-first audiences, for example:

- `REGISTRANTS_FOR_EVENT`
- `ALL_EVENT_CONTACTS_DEDUPED`
- `REGISTRANTS_NOT_FOR_EVENT`
- `CHURCH_MEMBERS_WITH_EMAIL`
- `CHURCH_MEMBERS_AGE_RANGE`
- `CHURCH_MEMBERS_BIRTHDAY_MONTH` (optional, pastoral)

### `email_sends` and unsubscribe (open design)

Today: one `member_id` per send ([`sql/001_core.sql`](../../sql/001_core.sql) L138).

**Pick at implementation time:**

- Polymorphic `(recipient_kind, recipient_id)` for `church_member` vs `registration_contact`, or
- Dedupe campaigns by normalized **email** + store opt-out per email for blasts.

Transactional registration confirmation may remain separate from marketing opt-out ([`public/unsubscribe.php`](../../public/unsubscribe.php) today is member-scoped).

---

## Migration and data rules

1. **Backfill:** Add `full_name`, `phone`, `email` on `event_registrations`; populate from `JOIN members` for existing rows.
2. **Split identity:** After backfill, drop `member_id` FK/column; add `uk_reg_event_phone`.
3. **Membership rows:** Admin review: rows that exist only because of past registration—delete from book **without** losing registrations (impossible today due to CASCADE; possible after split).
4. **Book-only rows:** People in the membership register who never registered online—unchanged.
5. **Add `date_of_birth DATE NULL`** on `members`; no backfill required.

---

## Implementation phases (later IMP wave)

### Phase A — Schema

- New migration: `sql/003_membership_registrations_split.sql` (name TBD).
- Backfill + constraints as above; `date_of_birth` on `members`.

### Phase B — Write path

- [`public/api/register.php`](../../public/api/register.php): insert only `event_registrations`; no `INSERT INTO members`.
- [`lib/validators.php`](../../lib/validators.php): `validateMemberUpsert` drops lifecycle; add optional `date_of_birth` validation.

### Phase C — Admin UX

- [`lib/events-admin.php`](../../lib/events-admin.php) / [`public/admin/events.php`](../../public/admin/events.php): registrants from `event_registrations` only; remove lifecycle column.
- [`public/api/admin/export-registrants.php`](../../public/api/admin/export-registrants.php): CSV from registration columns.
- [`lib/members-admin.php`](../../lib/members-admin.php) / [`public/admin/members.php`](../../public/admin/members.php): rename labels to “Membership book”; DOB field; birthday surfacing; drop lifecycle UI.

### Phase D — Outreach (event-first)

- [`lib/outreach-admin.php`](../../lib/outreach-admin.php), [`public/admin/invites.php`](../../public/admin/invites.php), [`public/api/admin/notify.php`](../../public/api/admin/notify.php): new audience SQL.
- Update [`scripts/imp06-verify-cli.php`](../../scripts/imp06-verify-cli.php), [`scripts/imp14-verify-cli.php`](../../scripts/imp14-verify-cli.php).

### Phase E — Cleanup

- Remove unused `MEMBER_LIFECYCLE_STAGES` usage.
- Note in [`../11-crm-outreach.md`](../11-crm-outreach.md) / [`../05-admin-events.md`](../05-admin-events.md) that audience semantics follow this v2 doc when split is implemented.

---

## Non-goals

- Auto-promoting an event registrant to “church member” in the book.
- `lifecycle_stage` / lead vs member labels at registration time.
- Storing date of birth on event registration rows (book only).

---

## Open decisions (implementer)

1. Optional `member_id` on `event_registrations` for manual link—yes/no in phase 1.
2. `email_sends` polymorphic vs email-keyed dedupe + global marketing opt-out table.
3. Whether registration rows need their own `consent_given` / `unsubscribed_at` for event-only contacts receiving Brevo blasts.

---

## File map (when implementing)

| Concern | Files |
|---------|--------|
| DDL | [`sql/001_core.sql`](../../sql/001_core.sql) (reference), new `sql/003_*` |
| Public register | [`public/api/register.php`](../../public/api/register.php), [`lib/validators.php`](../../lib/validators.php) |
| Event registrants | [`lib/events-admin.php`](../../lib/events-admin.php), [`public/admin/events.php`](../../public/admin/events.php), [`public/api/admin/export-registrants.php`](../../public/api/admin/export-registrants.php) |
| Membership book | [`lib/members-admin.php`](../../lib/members-admin.php), [`public/admin/members.php`](../../public/admin/members.php), [`public/api/admin/members.php`](../../public/api/admin/members.php) |
| Outreach | [`lib/outreach-admin.php`](../../lib/outreach-admin.php), [`public/admin/invites.php`](../../public/admin/invites.php), [`public/api/admin/notify.php`](../../public/api/admin/notify.php), [`public/unsubscribe.php`](../../public/unsubscribe.php) |
| Verify scripts | [`scripts/imp06-verify-cli.php`](../../scripts/imp06-verify-cli.php), [`scripts/imp14-verify-cli.php`](../../scripts/imp14-verify-cli.php) |