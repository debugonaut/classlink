-- =========================================================
-- ClassLink — Supabase SQL Setup
-- Run this in: Supabase Dashboard > SQL Editor
-- =========================================================

-- 1. TEACHERS TABLE
CREATE TABLE IF NOT EXISTS teachers (
  id          SERIAL PRIMARY KEY,
  code        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  subjects    TEXT[] DEFAULT '{}'
);

INSERT INTO teachers (code, name, subjects) VALUES
  ('GNT', 'Ms. Gauri Thite',            ARRAY['DBMS', 'OOP Java', 'EAD Adv Java']),
  ('VDR', 'Mr. Vaibhav Rewaskar',        ARRAY['TOC']),
  ('NSG', 'Ms. Nita Gore',               ARRAY['ADS']),
  ('SRK', 'Mr. Suhas Kothavle',          ARRAY['AM']),
  ('SR',  'Ms. Shweta Rane',             ARRAY['EI']),
  ('KSD', 'Ms. Kanchan Dhote',           ARRAY['ES']),
  ('PAM', 'Ms. Poonam Manjare',          ARRAY['OOP Java']),
  ('TBT', 'Ms. Tejas Tambe',             ARRAY['EAD Adv Java', 'EI']),
  ('PPL', 'Ms. Pranali Lokhande',        ARRAY['EI Lab']),
  ('PD',  'Mr. Pankaj Devre',            ARRAY['EI']),
  ('RK',  'Ms. Rutuja Kadam',            ARRAY['EI Lab']),
  ('PDK', 'Ms. Pratiksha Kale',          ARRAY['ADS']),
  ('JSM', 'Ms. Jaya Mane',               ARRAY['DBMS']),
  ('PUN', 'Ms. Priyanka Nalawade',       ARRAY['OOP Java']),
  ('SPD', 'Dr. Sayalee Deshmukh',        ARRAY['AM']),
  ('PLP', 'Dr. Padmalochan Pradhan',     ARRAY['ES'])
ON CONFLICT (code) DO NOTHING;

-- 2. POSTED LINKS TABLE
CREATE TABLE IF NOT EXISTS posted_links (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at    TIMESTAMPTZ DEFAULT now(),
  expires_at    TIMESTAMPTZ NOT NULL,
  teacher_code  TEXT NOT NULL REFERENCES teachers(code),
  teacher_name  TEXT NOT NULL,
  subject_short TEXT,
  subject_full  TEXT,
  division      TEXT NOT NULL CHECK (division IN ('A','B','BOTH')),
  batches       TEXT[] NOT NULL DEFAULT '{}',
  meeting_url   TEXT NOT NULL,
  note          TEXT,
  is_manual     BOOLEAN DEFAULT TRUE
);

-- Index for fast student polling (filter by expires_at)
CREATE INDEX IF NOT EXISTS idx_posted_links_expires ON posted_links (expires_at);

-- 3. ENABLE REALTIME
-- Go to: Supabase Dashboard > Database > Replication > Tables
-- Enable replication for "posted_links" table
-- OR run:
ALTER PUBLICATION supabase_realtime ADD TABLE posted_links;

-- 4. ROW LEVEL SECURITY
ALTER TABLE posted_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers     ENABLE ROW LEVEL SECURITY;

-- Allow anyone to READ teachers and active posted_links (public data)
CREATE POLICY "Public read teachers" ON teachers FOR SELECT USING (true);
CREATE POLICY "Public read active links" ON posted_links FOR SELECT USING (expires_at > now());

-- Allow anyone to INSERT a posted_link (teacher code = password, no accounts)
CREATE POLICY "Anyone can post links" ON posted_links FOR INSERT WITH CHECK (true);

-- Allow update/delete only for own teacher_code
-- (Note: without real auth, this is honour-based. Admin deletes via service role.)
CREATE POLICY "Teacher can update own links" ON posted_links FOR UPDATE USING (true);
CREATE POLICY "Teacher can delete own links" ON posted_links FOR DELETE USING (true);

-- 5. CLEANUP FUNCTION (optional) — auto-delete expired links daily
CREATE OR REPLACE FUNCTION delete_expired_links() RETURNS void AS $$
  DELETE FROM posted_links WHERE expires_at < now();
$$ LANGUAGE sql;

-- To schedule this, use pg_cron (available in Supabase):
-- SELECT cron.schedule('cleanup-expired-links', '0 * * * *', 'SELECT delete_expired_links()');
