-- Migration 005: Create rankings table
CREATE TYPE rank_tier AS ENUM (
  'bronze', 'silver', 'gold', 'platinum', 'diamond', 'legendary'
);

CREATE TABLE rankings (
  id          BIGSERIAL   PRIMARY KEY,
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  season_id   INTEGER     NOT NULL REFERENCES seasons(id),

  season_xp   INTEGER     NOT NULL DEFAULT 0,
  rank_tier   rank_tier   NOT NULL DEFAULT 'bronze',
  position    INTEGER,

  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),

  UNIQUE (user_id, season_id)
);

CREATE INDEX rankings_season_xp_idx ON rankings(season_id, season_xp DESC);
