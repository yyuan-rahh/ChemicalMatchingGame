import { Tile, Difficulty, Rarity } from '../types/game';

interface LayoutConfig {
  layers: number;
  tilesPerLayer: number[];
  spacing: number;
}

const LAYOUT_CONFIGS: Record<Difficulty, LayoutConfig> = {
  easy: { layers: 3, tilesPerLayer: [8, 10, 12], spacing: 80 },
  medium: { layers: 4, tilesPerLayer: [10, 12, 14, 16], spacing: 70 },
  hard: { layers: 5, tilesPerLayer: [12, 14, 16, 18, 20], spacing: 60 },
};

export function generateLayout(
  tiles: Tile[],
  difficulty: Difficulty
): Tile[] {
  const config = LAYOUT_CONFIGS[difficulty];
  const layoutTiles: Tile[] = [];
  let tileIndex = 0;
  
  for (let layer = 0; layer < config.layers; layer++) {
    const tilesInLayer = config.tilesPerLayer[layer];
    const startX = (window.innerWidth - (tilesInLayer * config.spacing)) / 2;
    
    for (let i = 0; i < tilesInLayer && tileIndex < tiles.length; i++) {
      const tile = tiles[tileIndex];
      layoutTiles.push({
        ...tile,
        x: startX + i * config.spacing,
        y: 100 + layer * 120,
        layer,
        isFree: layer === config.layers - 1, // Only bottom layer is initially free
      });
      tileIndex++;
    }
  }
  
  // Update free status based on neighbors
  return updateFreeTiles(layoutTiles, config);
}

function updateFreeTiles(tiles: Tile[], config: LayoutConfig): Tile[] {
  return tiles.map(tile => {
    if (tile.layer === config.layers - 1) {
      return { ...tile, isFree: true };
    }
    
    // Check if tile has neighbors blocking it
    const neighborsBelow = tiles.filter(t => 
      t.layer === tile.layer + 1 &&
      Math.abs(t.x - tile.x) < config.spacing / 2
    );
    
    return { ...tile, isFree: neighborsBelow.length === 0 };
  });
}

// Calculate rarity-based tile counts for covalent compounds
export function getTileCountByRarity(rarity: Rarity | null): number {
  switch (rarity) {
    case 'common': return 4;
    case 'less_common': return 3;
    case 'rare': return 2;
    case 'very_rare': return 1;
    default: return 2;
  }
}

