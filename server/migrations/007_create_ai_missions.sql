-- Migration 007: Create categories, missions, and add fields to tasks
CREATE TABLE categories (
  id         UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  name       VARCHAR(255)  NOT NULL UNIQUE,
  created_at TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Insert some default categories
INSERT INTO categories (name) VALUES ('Trabalho'), ('Estudo'), ('Saúde'), ('Pessoal'), ('Outro') ON CONFLICT DO NOTHING;

CREATE TABLE missions (
  id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id UUID          REFERENCES categories(id),
  name        VARCHAR(255)  NOT NULL,
  objective   TEXT          NOT NULL,
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE INDEX missions_user_id_idx ON missions(user_id);

-- ENUM for Difficulty ('FACIL', 'MEDIO', 'DIFICIL', 'MUITO_DIFICIL')
CREATE TYPE task_difficulty AS ENUM ('FACIL', 'MEDIO', 'DIFICIL', 'MUITO_DIFICIL');

ALTER TABLE tasks ADD COLUMN difficulty task_difficulty NOT NULL DEFAULT 'MEDIO';
ALTER TABLE tasks ADD COLUMN mission_id UUID REFERENCES missions(id) ON DELETE SET NULL;

CREATE INDEX tasks_mission_id_idx ON tasks(mission_id);
