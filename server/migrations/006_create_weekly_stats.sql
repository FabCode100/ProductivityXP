-- Migration 006: Create weekly_stats table
CREATE TABLE weekly_stats (
  id              BIGSERIAL     PRIMARY KEY,
  user_id         UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  season_id       INTEGER       REFERENCES seasons(id),

  week_start      DATE          NOT NULL,
  tasks_completed INTEGER       NOT NULL DEFAULT 0,
  xp_earned       INTEGER       NOT NULL DEFAULT 0,
  streak_days     INTEGER       NOT NULL DEFAULT 0,
  top_category    task_category,

  created_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),

  UNIQUE (user_id, week_start)
);

CREATE INDEX weekly_stats_user_week_idx ON weekly_stats(user_id, week_start DESC);
