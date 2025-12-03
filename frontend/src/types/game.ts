export type Difficulty = 'easy' | 'medium' | 'hard';
export type GameMode = 'ionic' | 'covalent' | 'mixed';
export type Rarity = 'common' | 'less_common' | 'rare' | 'very_rare';

export interface IonicCompound {
  id: number;
  cation: string;
  anion: string;
  formula: string;
  name: string;
  stock_name: string | null;
  uses_stock_system: boolean;
  difficulty: Difficulty;
}

export interface CovalentCompound {
  id: number;
  element_composition: string; // JSON string
  formula: string;
  name: string;
  difficulty: Difficulty;
  rarity: Rarity | null;
}

export type TileType = 'ion' | 'element' | 'name' | 'compound';

export interface Tile {
  id: string;
  type: TileType;
  content: string; // ion symbol, element symbol, compound name, or compound formula
  compoundId?: number;
  isFree: boolean;
  isSelected: boolean;
  x: number;
  y: number;
  layer: number;
  compoundType?: 'ionic' | 'covalent';
}

export interface GameState {
  mode: GameMode | null;
  difficulty: Difficulty | null;
  tiles: Tile[];
  selectedTiles: string[]; // tile IDs
  compoundTiles: Tile[]; // tiles created from matches
  isWon: boolean;
  ionicCompounds: IonicCompound[];
  covalentCompounds: CovalentCompound[];
}

