-- Migration 002: Create seasons table
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE seasons (
  id          SERIAL       PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  theme       VARCHAR(100),
  starts_at   TIMESTAMPTZ  NOT NULL,
  ends_at     TIMESTAMPTZ  NOT NULL,
  is_active   BOOLEAN      NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),

  -- Prevent time range overlaps between seasons
  CONSTRAINT seasons_no_overlap EXCLUDE USING gist (
    tstzrange(starts_at, ends_at) WITH &&
  )
);

-- Seed with Season 1
INSERT INTO seasons (name, theme, starts_at, ends_at, is_active)
VALUES (
  'Season 1: The Grind',
  'foundation',
  now(),
  now() + interval '90 days',
  true
);
