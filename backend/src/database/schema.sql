-- Common ions table for auto-generation
CREATE TABLE IF NOT EXISTS common_ions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  symbol TEXT NOT NULL UNIQUE,
  charge INTEGER NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('cation', 'anion')),
  difficulty TEXT NOT NULL CHECK(difficulty IN ('easy', 'medium', 'hard')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Common elements table for covalent compound generation
CREATE TABLE IF NOT EXISTS common_elements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  symbol TEXT NOT NULL UNIQUE,
  difficulty TEXT NOT NULL CHECK(difficulty IN ('easy', 'medium', 'hard')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Ionic compounds table
CREATE TABLE IF NOT EXISTS ionic_compounds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cation TEXT NOT NULL,
  anion TEXT NOT NULL,
  formula TEXT NOT NULL,
  name TEXT NOT NULL,
  stock_name TEXT,
  uses_stock_system BOOLEAN DEFAULT 0,
  difficulty TEXT NOT NULL CHECK(difficulty IN ('easy', 'medium', 'hard')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Covalent compounds table
CREATE TABLE IF NOT EXISTS covalent_compounds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  element_composition TEXT NOT NULL, -- JSON string like '{"H": 2, "O": 1}'
  formula TEXT NOT NULL,
  name TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK(difficulty IN ('easy', 'medium', 'hard')),
  rarity TEXT CHECK(rarity IN ('common', 'less_common', 'rare', 'very_rare')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_ionic_difficulty ON ionic_compounds(difficulty);
CREATE INDEX IF NOT EXISTS idx_covalent_difficulty ON covalent_compounds(difficulty);
CREATE INDEX IF NOT EXISTS idx_covalent_rarity ON covalent_compounds(rarity);

