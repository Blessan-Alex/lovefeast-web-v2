-- IMP-02-HF: members.email NOT NULL + UNIQUE (live DB only)
-- Prerequisite: human dedupe — no NULL emails, no duplicate emails remain.
-- Do NOT run on greenfield installs; use NOT NULL + UNIQUE in 001_core.sql instead.

ALTER TABLE members
  MODIFY email VARCHAR(255) NOT NULL;

CREATE UNIQUE INDEX uk_members_email ON members (email);