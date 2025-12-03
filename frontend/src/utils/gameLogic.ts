import { Tile, IonicCompound, CovalentCompound, GameMode } from '../types/game';
import { canFormIonicCompound, parseElementComposition, matchCovalentComposition } from './chemicalUtils';

export function checkIonMatch(tile1: Tile, tile2: Tile, compounds: IonicCompound[]): IonicCompound | null {
  if (tile1.type !== 'ion' || tile2.type !== 'ion') return null;
  
  const ion1 = tile1.content;
  const ion2 = tile2.content;
  
  if (!canFormIonicCompound(ion1, ion2)) return null;
  
  // Find matching compound
  const compound = compounds.find(c => 
    (c.cation === ion1 && c.anion === ion2) ||
    (c.cation === ion2 && c.anion === ion1)
  );
  
  return compound || null;
}

export function checkCovalentMatch(
  selectedElements: Record<string, number>,
  compounds: CovalentCompound[]
): CovalentCompound | null {
  for (const compound of compounds) {
    const composition = parseElementComposition(compound.element_composition);
    if (matchCovalentComposition(selectedElements, composition)) {
      return compound;
    }
  }
  return null;
}

export function checkCompoundNameMatch(tile: Tile, compoundTile: Tile): boolean {
  if (tile.type !== 'name' || compoundTile.type !== 'compound') return false;
  return tile.content === compoundTile.content;
}

export function updateFreeTilesAfterRemoval(tiles: Tile[]): Tile[] {
  // Group tiles by layer
  const tilesByLayer: Record<number, Tile[]> = {};
  tiles.forEach(tile => {
    if (!tilesByLayer[tile.layer]) tilesByLayer[tile.layer] = [];
    tilesByLayer[tile.layer].push(tile);
  });
  
  const layers = Object.keys(tilesByLayer).map(Number).sort((a, b) => a - b);
  
  return tiles.map(tile => {
    if (tile.layer === layers[layers.length - 1]) {
      return { ...tile, isFree: true };
    }
    
    const layerBelow = tile.layer + 1;
    if (!tilesByLayer[layerBelow]) {
      return { ...tile, isFree: true };
    }
    
    // Check if any tile below blocks this one
    const blockingTiles = tilesByLayer[layerBelow].filter(t => 
      Math.abs(t.x - tile.x) < 60
    );
    
    return { ...tile, isFree: blockingTiles.length === 0 };
  });
}

export function checkWinCondition(tiles: Tile[]): boolean {
  return tiles.length === 0;
}

