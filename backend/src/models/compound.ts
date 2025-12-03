import db from '../database/db.js';

export interface IonicCompound {
  id: number;
  cation: string;
  anion: string;
  formula: string;
  name: string;
  stock_name: string | null;
  uses_stock_system: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface CovalentCompound {
  id: number;
  element_composition: string; // JSON string
  formula: string;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  rarity: 'common' | 'less_common' | 'rare' | 'very_rare' | null;
}

export function getIonicCompounds(difficulty?: string): IonicCompound[] {
  if (difficulty) {
    const stmt = db.prepare('SELECT * FROM ionic_compounds WHERE difficulty = ?');
    return stmt.all(difficulty) as IonicCompound[];
  }
  const stmt = db.prepare('SELECT * FROM ionic_compounds');
  return stmt.all() as IonicCompound[];
}

export function getCovalentCompounds(difficulty?: string): CovalentCompound[] {
  if (difficulty) {
    const stmt = db.prepare('SELECT * FROM covalent_compounds WHERE difficulty = ?');
    return stmt.all(difficulty) as CovalentCompound[];
  }
  const stmt = db.prepare('SELECT * FROM covalent_compounds');
  return stmt.all() as CovalentCompound[];
}

