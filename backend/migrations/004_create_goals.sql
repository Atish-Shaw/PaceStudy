CREATE TABLE goals (
  id             SERIAL PRIMARY KEY,
  user_id        INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  period         TEXT NOT NULL,
  target_minutes INT NOT NULL,
  
  CHECK (period IN ('daily', 'weekly')),
  CHECK (target_minutes > 0),
  UNIQUE (user_id, period)
);