// Stock system name generation for transition metals
const METAL_NAMES: Record<string, string> = {
  'Fe': 'iron',
  'Cu': 'copper',
  'Cr': 'chromium',
  'Mn': 'manganese',
  'Sn': 'tin',
  'Pb': 'lead',
  'Co': 'cobalt',
  'Ni': 'nickel',
  'Hg': 'mercury',
  'Ti': 'titanium',
  'V': 'vanadium',
  'Au': 'gold',
  'Ag': 'silver',
};

const ROMAN_NUMERALS: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
  6: 'VI',
  7: 'VII',
  8: 'VIII',
};

// Generate Stock system name for transition metal
export function generateStockName(cation: string, anion: string, formula: string): string | null {
  // Extract metal symbol and charge from cation (e.g., "Fe2+" -> "Fe", 2)
  const match = cation.match(/^([A-Z][a-z]?)(\d*)\+$/);
  if (!match) return null;
  
  const metalSymbol = match[1];
  const charge = parseInt(match[2] || '1');
  
  // Only use Stock system for transition metals with multiple oxidation states
  if (!METAL_NAMES[metalSymbol]) return null;
  
  const metalName = METAL_NAMES[metalSymbol];
  const romanNumeral = ROMAN_NUMERALS[charge];
  
  if (!romanNumeral) return null;
  
  // Generate anion name
  const anionName = getAnionName(anion);
  
  return `${metalName}(${romanNumeral}) ${anionName}`;
}

function getAnionName(anion: string): string {
  const anionNames: Record<string, string> = {
    'Cl-': 'chloride',
    'F-': 'fluoride',
    'Br-': 'bromide',
    'I-': 'iodide',
    'O2-': 'oxide',
    'S2-': 'sulfide',
    'N3-': 'nitride',
    'P3-': 'phosphide',
    'CO3^2-': 'carbonate',
    'SO4^2-': 'sulfate',
    'NO3-': 'nitrate',
    'OH-': 'hydroxide',
    'PO4^3-': 'phosphate',
    'CrO4^2-': 'chromate',
  };
  
  return anionNames[anion] || anion.toLowerCase().replace(/[^a-z]/g, '') + 'ide';
}

// Check if compound uses Stock system
export function usesStockSystem(cation: string): boolean {
  const match = cation.match(/^([A-Z][a-z]?)(\d*)\+$/);
  if (!match) return false;
  
  const metalSymbol = match[1];
  return METAL_NAMES.hasOwnProperty(metalSymbol);
}

// Parse charge from ion symbol
export function parseCharge(ion: string): number {
  if (ion.includes('+')) {
    const match = ion.match(/(\d*)\+$/);
    return match ? parseInt(match[1] || '1') : 0;
  } else if (ion.includes('-')) {
    const match = ion.match(/(\d*)-$/);
    return match ? -parseInt(match[1] || '1') : 0;
  }
  return 0;
}

// Balance charges to create neutral compound
export function balanceCharges(cation: string, anion: string): { cationCount: number; anionCount: number } {
  const cationCharge = Math.abs(parseCharge(cation));
  const anionCharge = Math.abs(parseCharge(anion));
  
  // Find LCM to balance charges
  const lcm = (a: number, b: number) => {
    return (a * b) / gcd(a, b);
  };
  
  const gcd = (a: number, b: number) => {
    return b === 0 ? a : gcd(b, a % b);
  };
  
  const totalCharge = lcm(cationCharge, anionCharge);
  
  return {
    cationCount: totalCharge / cationCharge,
    anionCount: totalCharge / anionCharge,
  };
}

// Generate formula from ions
export function generateFormula(cation: string, anion: string): string {
  const { cationCount, anionCount } = balanceCharges(cation, anion);
  
  const cationSymbol = cation.replace(/[\d+-]/g, '');
  const anionSymbol = anion.replace(/[\d^+-]/g, '');
  
  let formula = cationSymbol;
  if (cationCount > 1) formula += cationCount;
  
  formula += anionSymbol;
  if (anionCount > 1) formula += anionCount;
  
  return formula;
}

// Generate traditional name (non-Stock)
export function generateTraditionalName(cation: string, anion: string): string {
  const cationName = getCationName(cation);
  const anionName = getAnionName(anion);
  return `${cationName} ${anionName}`;
}

function getCationName(cation: string): string {
  const cationNames: Record<string, string> = {
    'Na+': 'sodium',
    'K+': 'potassium',
    'Li+': 'lithium',
    'Rb+': 'rubidium',
    'Cs+': 'cesium',
    'Mg2+': 'magnesium',
    'Ca2+': 'calcium',
    'Ba2+': 'barium',
    'Sr2+': 'strontium',
    'Al3+': 'aluminum',
    'Zn2+': 'zinc',
    'Ag+': 'silver',
  };
  
  return cationNames[cation] || cation.replace(/[\d+-]/g, '').toLowerCase();
}

