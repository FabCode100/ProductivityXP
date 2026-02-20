-- Migration 004: Create xp_logs table
CREATE TYPE xp_source AS ENUM (
  'task_completed',
  'streak_bonus',
  'season_bonus',
  'manual_adjustment'
);

CREATE TABLE xp_logs (
  id          BIGSERIAL    PRIMARY KEY,
  user_id     UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  task_id     UUID         REFERENCES tasks(id) ON DELETE SET NULL,
  season_id   INTEGER      REFERENCES seasons(id),

  source      xp_source    NOT NULL,
  amount      INTEGER      NOT NULL,
  note        TEXT,
  earned_at   TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE INDEX xp_logs_user_id_idx   ON xp_logs(user_id);
CREATE INDEX xp_logs_earned_at_idx ON xp_logs(earned_at);
