CREATE TABLE IF NOT EXISTS callback_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT,
  preferred_slot TEXT,
  tier TEXT,
  score INTEGER,
  created_at TEXT NOT NULL
);
