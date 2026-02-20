-- Migration 003: Create tasks table
CREATE TYPE task_status   AS ENUM ('pending', 'in_progress', 'completed', 'archived');
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE task_category AS ENUM ('work', 'study', 'health', 'personal', 'other');

CREATE TABLE tasks (
  id           UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  season_id    INTEGER       REFERENCES seasons(id),

  title        VARCHAR(255)  NOT NULL,
  description  TEXT,
  category     task_category NOT NULL DEFAULT 'other',
  priority     task_priority NOT NULL DEFAULT 'medium',
  status       task_status   NOT NULL DEFAULT 'pending',

  xp_reward    INTEGER       NOT NULL DEFAULT 10,
  due_at       TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,

  created_at   TIMESTAMPTZ   NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE INDEX tasks_user_id_idx ON tasks(user_id);
CREATE INDEX tasks_status_idx  ON tasks(status);
CREATE INDEX tasks_due_at_idx  ON tasks(due_at);
