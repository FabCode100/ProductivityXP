-- Migration 001: Create users table
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id                UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  username          VARCHAR(50)  UNIQUE NOT NULL,
  email             VARCHAR(255) UNIQUE NOT NULL,
  password_hash     TEXT         NOT NULL,
  avatar_url        TEXT,

  -- XP & Leveling
  total_xp          INTEGER      NOT NULL DEFAULT 0,
  current_level     INTEGER      NOT NULL DEFAULT 1,
  season_xp         INTEGER      NOT NULL DEFAULT 0,

  -- Streaks
  current_streak    INTEGER      NOT NULL DEFAULT 0,
  longest_streak    INTEGER      NOT NULL DEFAULT 0,
  last_activity_at  TIMESTAMPTZ,

  created_at        TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ  NOT NULL DEFAULT now()
);
