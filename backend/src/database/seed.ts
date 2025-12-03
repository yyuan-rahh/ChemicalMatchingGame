import Database from 'better-sqlite3';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { generateStockName, generateTraditionalName, generateFormula, usesStockSystem } from '../utils/chemicalUtils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, '../../compounds.db');
const db = new Database(dbPath);

// Seed common ions
const commonIons = [
  // Easy - Simple monatomic ions
  { symbol: 'Na+', charge: 1, type: 'cation', difficulty: 'easy' },
  { symbol: 'K+', charge: 1, type: 'cation', difficulty: 'easy' },
  { symbol: 'Li+', charge: 1, type: 'cation', difficulty: 'easy' },
  { symbol: 'Cl-', charge: -1, type: 'anion', difficulty: 'easy' },
  { symbol: 'F-', charge: -1, type: 'anion', difficulty: 'easy' },
  { symbol: 'Br-', charge: -1, type: 'anion', difficulty: 'easy' },
  { symbol: 'I-', charge: -1, type: 'anion', difficulty: 'easy' },
  { symbol: 'Mg2+', charge: 2, type: 'cation', difficulty: 'easy' },
  { symbol: 'Ca2+', charge: 2, type: 'cation', difficulty: 'easy' },
  { symbol: 'O2-', charge: -2, type: 'anion', difficulty: 'easy' },
  
  // Medium - Polyatomic ions
  { symbol: 'CO3^2-', charge: -2, type: 'anion', difficulty: 'medium' },
  { symbol: 'SO4^2-', charge: -2, type: 'anion', difficulty: 'medium' },
  { symbol: 'NO3-', charge: -1, type: 'anion', difficulty: 'medium' },
  { symbol: 'OH-', charge: -1, type: 'anion', difficulty: 'medium' },
  { symbol: 'Ba2+', charge: 2, type: 'cation', difficulty: 'medium' },
  { symbol: 'Sr2+', charge: 2, type: 'cation', difficulty: 'medium' },
  { symbol: 'Al3+', charge: 3, type: 'cation', difficulty: 'medium' },
  { symbol: 'Zn2+', charge: 2, type: 'cation', difficulty: 'medium' },
  { symbol: 'Ag+', charge: 1, type: 'cation', difficulty: 'medium' },
  
  // Hard - Transition metals with multiple oxidation states
  { symbol: 'Fe2+', charge: 2, type: 'cation', difficulty: 'hard' },
  { symbol: 'Fe3+', charge: 3, type: 'cation', difficulty: 'hard' },
  { symbol: 'Cu+', charge: 1, type: 'cation', difficulty: 'hard' },
  { symbol: 'Cu2+', charge: 2, type: 'cation', difficulty: 'hard' },
  { symbol: 'Cr2+', charge: 2, type: 'cation', difficulty: 'hard' },
  { symbol: 'Cr3+', charge: 3, type: 'cation', difficulty: 'hard' },
  { symbol: 'Mn2+', charge: 2, type: 'cation', difficulty: 'hard' },
  { symbol: 'Mn3+', charge: 3, type: 'cation', difficulty: 'hard' },
  { symbol: 'Sn2+', charge: 2, type: 'cation', difficulty: 'hard' },
  { symbol: 'Sn4+', charge: 4, type: 'cation', difficulty: 'hard' },
  { symbol: 'Pb2+', charge: 2, type: 'cation', difficulty: 'hard' },
  { symbol: 'Pb4+', charge: 4, type: 'cation', difficulty: 'hard' },
  { symbol: 'PO4^3-', charge: -3, type: 'anion', difficulty: 'hard' },
  { symbol: 'CrO4^2-', charge: -2, type: 'anion', difficulty: 'hard' },
];

// Seed common elements for covalent compounds
const commonElements = [
  { symbol: 'H', difficulty: 'easy' },
  { symbol: 'O', difficulty: 'easy' },
  { symbol: 'N', difficulty: 'easy' },
  { symbol: 'C', difficulty: 'easy' },
  { symbol: 'F', difficulty: 'easy' },
  { symbol: 'Cl', difficulty: 'medium' },
  { symbol: 'S', difficulty: 'medium' },
  { symbol: 'P', difficulty: 'medium' },
  { symbol: 'Br', difficulty: 'hard' },
  { symbol: 'I', difficulty: 'hard' },
  { symbol: 'Se', difficulty: 'hard' },
];

// Insert ions
const insertIon = db.prepare('INSERT OR IGNORE INTO common_ions (symbol, charge, type, difficulty) VALUES (?, ?, ?, ?)');
commonIons.forEach(ion => {
  insertIon.run(ion.symbol, ion.charge, ion.type, ion.difficulty);
});

// Insert elements
const insertElement = db.prepare('INSERT OR IGNORE INTO common_elements (symbol, difficulty) VALUES (?, ?)');
commonElements.forEach(el => {
  insertElement.run(el.symbol, el.difficulty);
});

// Generate ionic compounds
function generateIonicCompounds() {
  const cations = db.prepare('SELECT * FROM common_ions WHERE type = ?').all('cation') as any[];
  const anions = db.prepare('SELECT * FROM common_ions WHERE type = ?').all('anion') as any[];
  
  const insertCompound = db.prepare(`
    INSERT OR IGNORE INTO ionic_compounds 
    (cation, anion, formula, name, stock_name, uses_stock_system, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  for (const cation of cations) {
    for (const anion of anions) {
      // Use the higher difficulty
      const difficulty = cation.difficulty === 'hard' || anion.difficulty === 'hard' ? 'hard' :
                        cation.difficulty === 'medium' || anion.difficulty === 'medium' ? 'medium' : 'easy';
      
      const formula = generateFormula(cation.symbol, anion.symbol);
      const usesStock = usesStockSystem(cation.symbol);
      const stockName = usesStock ? generateStockName(cation.symbol, anion.symbol, formula) : null;
      const traditionalName = generateTraditionalName(cation.symbol, anion.symbol);
      const name = stockName || traditionalName;
      
      insertCompound.run(
        cation.symbol,
        anion.symbol,
        formula,
        name,
        stockName,
        usesStock ? 1 : 0,
        difficulty
      );
    }
  }
}

// Seed covalent compounds
const covalentCompounds = [
  // Easy
  { composition: { H: 2, O: 1 }, formula: 'H2O', name: 'dihydrogen monoxide', difficulty: 'easy', rarity: 'common' },
  { composition: { C: 1, O: 2 }, formula: 'CO2', name: 'carbon dioxide', difficulty: 'easy', rarity: 'common' },
  { composition: { N: 1, H: 3 }, formula: 'NH3', name: 'nitrogen trihydride', difficulty: 'easy', rarity: 'common' },
  { composition: { C: 1, H: 4 }, formula: 'CH4', name: 'carbon tetrahydride', difficulty: 'easy', rarity: 'common' },
  { composition: { H: 2, S: 1 }, formula: 'H2S', name: 'dihydrogen monosulfide', difficulty: 'easy', rarity: 'common' },
  
  // Medium
  { composition: { C: 2, H: 6 }, formula: 'C2H6', name: 'dicarbon hexahydride', difficulty: 'medium', rarity: 'common' },
  { composition: { C: 2, H: 4 }, formula: 'C2H4', name: 'dicarbon tetrahydride', difficulty: 'medium', rarity: 'common' },
  { composition: { H: 2, S: 1, O: 4 }, formula: 'H2SO4', name: 'dihydrogen sulfate', difficulty: 'medium', rarity: 'less_common' },
  { composition: { H: 1, N: 1, O: 3 }, formula: 'HNO3', name: 'hydrogen nitrate', difficulty: 'medium', rarity: 'less_common' },
  
  // Hard - AP Chem binary covalent compounds
  { composition: { N: 2, O: 5 }, formula: 'N2O5', name: 'dinitrogen pentoxide', difficulty: 'hard', rarity: 'rare' },
  { composition: { N: 2, O: 3 }, formula: 'N2O3', name: 'dinitrogen trioxide', difficulty: 'hard', rarity: 'rare' },
  { composition: { Cl: 2, O: 7 }, formula: 'Cl2O7', name: 'dichlorine heptoxide', difficulty: 'hard', rarity: 'very_rare' },
  { composition: { P: 4, O: 10 }, formula: 'P4O10', name: 'tetraphosphorus decoxide', difficulty: 'hard', rarity: 'very_rare' },
  { composition: { S: 1, F: 6 }, formula: 'SF6', name: 'sulfur hexafluoride', difficulty: 'hard', rarity: 'rare' },
  { composition: { Br: 1, F: 5 }, formula: 'BrF5', name: 'bromine pentafluoride', difficulty: 'hard', rarity: 'very_rare' },
  { composition: { I: 1, F: 7 }, formula: 'IF7', name: 'iodine heptafluoride', difficulty: 'hard', rarity: 'very_rare' },
  { composition: { I: 1, Cl: 3 }, formula: 'ICl3', name: 'iodine trichloride', difficulty: 'hard', rarity: 'rare' },
  { composition: { S: 2, Cl: 2 }, formula: 'S2Cl2', name: 'disulfur dichloride', difficulty: 'hard', rarity: 'rare' },
  { composition: { Se: 1, Cl: 4 }, formula: 'SeCl4', name: 'selenium tetrachloride', difficulty: 'hard', rarity: 'rare' },
  
  // Hard - Compounds with up to 10 of same element
  { composition: { C: 4, H: 10 }, formula: 'C4H10', name: 'tetracarbon decahydride', difficulty: 'hard', rarity: 'common' },
  { composition: { C: 6, H: 14 }, formula: 'C6H14', name: 'hexacarbon tetradecahydride', difficulty: 'hard', rarity: 'less_common' },
  { composition: { C: 8, H: 18 }, formula: 'C8H18', name: 'octacarbon octadecahydride', difficulty: 'hard', rarity: 'rare' },
  { composition: { C: 10, H: 22 }, formula: 'C10H22', name: 'decacarbon docosahydride', difficulty: 'hard', rarity: 'very_rare' },
];

const insertCovalent = db.prepare(`
  INSERT OR IGNORE INTO covalent_compounds 
  (element_composition, formula, name, difficulty, rarity)
  VALUES (?, ?, ?, ?, ?)
`);

covalentCompounds.forEach(compound => {
  insertCovalent.run(
    JSON.stringify(compound.composition),
    compound.formula,
    compound.name,
    compound.difficulty,
    compound.rarity
  );
});

// Generate ionic compounds
generateIonicCompounds();

console.log('Database seeded successfully!');
db.close();

