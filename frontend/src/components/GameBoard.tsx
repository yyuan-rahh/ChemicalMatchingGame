import React, { useState, useEffect, useMemo } from 'react';
import { Tile, GameMode, Difficulty, IonicCompound, CovalentCompound } from '../types/game';
import { fetchIonicCompounds, fetchCovalentCompounds } from '../services/api';
import { generateLayout, getTileCountByRarity } from '../utils/layoutGenerator';
import { checkIonMatch, checkCovalentMatch, checkCompoundNameMatch, updateFreeTilesAfterRemoval, checkWinCondition } from '../utils/gameLogic';
import { Tile as TileComponent } from './Tile';
import { GameStatus } from './GameStatus';
import { PeriodicTableModal } from './PeriodicTableModal';

interface GameBoardProps {
  mode: GameMode;
  difficulty: Difficulty;
  onBack: () => void;
}

export function GameBoard({ mode, difficulty, onBack }: GameBoardProps) {
  const [ionicCompounds, setIonicCompounds] = useState<IonicCompound[]>([]);
  const [covalentCompounds, setCovalentCompounds] = useState<CovalentCompound[]>([]);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [compoundTiles, setCompoundTiles] = useState<Tile[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [showPeriodicTable, setShowPeriodicTable] = useState(false);
  const [selectedElements, setSelectedElements] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCompounds() {
      try {
        if (mode === 'ionic' || mode === 'mixed') {
          const ionic = await fetchIonicCompounds(difficulty);
          setIonicCompounds(ionic);
        }
        if (mode === 'covalent' || mode === 'mixed') {
          const covalent = await fetchCovalentCompounds(difficulty);
          setCovalentCompounds(covalent);
        }
      } catch (error) {
        console.error('Failed to load compounds:', error);
      } finally {
        setLoading(false);
      }
    }
    loadCompounds();
  }, [mode, difficulty]);

  useEffect(() => {
    if (loading || (!ionicCompounds.length && !covalentCompounds.length)) return;
    
    const newTiles: Tile[] = [];
    let tileId = 0;

    // Generate ionic compound tiles
    if (mode === 'ionic' || mode === 'mixed') {
      ionicCompounds.forEach(compound => {
        // Add ion tiles
        newTiles.push({
          id: `ion-${tileId++}`,
          type: 'ion',
          content: compound.cation,
          compoundId: compound.id,
          isFree: false,
          isSelected: false,
          x: 0,
          y: 0,
          layer: 0,
          compoundType: 'ionic',
        });
        newTiles.push({
          id: `ion-${tileId++}`,
          type: 'ion',
          content: compound.anion,
          compoundId: compound.id,
          isFree: false,
          isSelected: false,
          x: 0,
          y: 0,
          layer: 0,
          compoundType: 'ionic',
        });
        // Add name tile
        newTiles.push({
          id: `name-${tileId++}`,
          type: 'name',
          content: compound.stock_name || compound.name,
          compoundId: compound.id,
          isFree: false,
          isSelected: false,
          x: 0,
          y: 0,
          layer: 0,
          compoundType: 'ionic',
        });
      });
    }

    // Generate covalent compound tiles
    if (mode === 'covalent' || mode === 'mixed') {
      covalentCompounds.forEach(compound => {
        const composition = JSON.parse(compound.element_composition);
        const tileCount = getTileCountByRarity(compound.rarity);
        
        // Add element tiles
        for (let i = 0; i < tileCount; i++) {
          Object.entries(composition).forEach(([element, count]) => {
            for (let j = 0; j < count; j++) {
              newTiles.push({
                id: `element-${tileId++}`,
                type: 'element',
                content: element,
                compoundId: compound.id,
                isFree: false,
                isSelected: false,
                x: 0,
                y: 0,
                layer: 0,
                compoundType: 'covalent',
              });
            }
          });
        }
        
        // Add name tiles
        for (let i = 0; i < tileCount; i++) {
          newTiles.push({
            id: `name-${tileId++}`,
            type: 'name',
            content: compound.name,
            compoundId: compound.id,
            isFree: false,
            isSelected: false,
            x: 0,
            y: 0,
            layer: 0,
            compoundType: 'covalent',
          });
        }
      });
    }

    // Shuffle tiles
    const shuffled = newTiles.sort(() => Math.random() - 0.5);
    const layoutTiles = generateLayout(shuffled, difficulty);
    setTiles(layoutTiles);
  }, [ionicCompounds, covalentCompounds, mode, difficulty, loading]);

  const handleTileClick = (tileId: string) => {
    const tile = tiles.find(t => t.id === tileId);
    if (!tile || !tile.isFree) return;

    if (tile.type === 'compound') {
      // Match compound with name
      const nameTile = tiles.find(t => t.type === 'name' && t.isSelected);
      if (nameTile && checkCompoundNameMatch(nameTile, tile)) {
        // Remove both tiles
        const newTiles = tiles.filter(t => t.id !== tileId && t.id !== nameTile.id);
        const updatedTiles = updateFreeTilesAfterRemoval(newTiles);
        setTiles(updatedTiles);
        setSelectedTiles([]);
        setCompoundTiles(compoundTiles.filter(t => t.id !== tileId));
        
        if (checkWinCondition(updatedTiles)) {
          setIsWon(true);
        }
      } else {
        // Select name tile for compound matching
        setSelectedTiles([tileId]);
        setTiles(tiles.map(t => ({ ...t, isSelected: t.id === tileId })));
      }
      return;
    }

    if (mode === 'ionic' || (mode === 'mixed' && tile.compoundType === 'ionic')) {
      // Ionic matching
      if (tile.type === 'ion') {
        if (selectedTiles.length === 0) {
          setSelectedTiles([tileId]);
          setTiles(tiles.map(t => ({ ...t, isSelected: t.id === tileId })));
        } else if (selectedTiles.length === 1) {
          const firstTile = tiles.find(t => t.id === selectedTiles[0]);
          if (firstTile && firstTile.type === 'ion') {
            const compound = checkIonMatch(firstTile, tile, ionicCompounds);
            if (compound) {
              // Create compound tile
              const compoundTile: Tile = {
                id: `compound-${Date.now()}`,
                type: 'compound',
                content: compound.stock_name || compound.name,
                compoundId: compound.id,
                isFree: true,
                isSelected: false,
                x: (firstTile.x + tile.x) / 2,
                y: Math.min(firstTile.y, tile.y) - 50,
                layer: Math.min(firstTile.layer, tile.layer),
                compoundType: 'ionic',
              };
              
              // Remove ion tiles, add compound tile
              const newTiles = tiles.filter(t => t.id !== tileId && t.id !== selectedTiles[0]);
              newTiles.push(compoundTile);
              const updatedTiles = updateFreeTilesAfterRemoval(newTiles);
              setTiles(updatedTiles);
              setCompoundTiles([...compoundTiles, compoundTile]);
              setSelectedTiles([]);
            } else {
              // Wrong match, deselect
              setSelectedTiles([]);
              setTiles(tiles.map(t => ({ ...t, isSelected: false })));
            }
          }
        }
      }
    } else {
      // Covalent matching - multi-select elements
      if (tile.type === 'element') {
        const currentCount = selectedElements[tile.content] || 0;
        if (currentCount < 10) {
          const newSelected = { ...selectedElements, [tile.content]: currentCount + 1 };
          setSelectedElements(newSelected);
          setSelectedTiles([...selectedTiles, tileId]);
          setTiles(tiles.map(t => t.id === tileId ? { ...t, isSelected: true } : t));
          
          // Check for match
          const compound = checkCovalentMatch(newSelected, covalentCompounds);
          if (compound) {
            // Create compound tile
            const compoundTile: Tile = {
              id: `compound-${Date.now()}`,
              type: 'compound',
              content: compound.name,
              compoundId: compound.id,
              isFree: true,
              isSelected: false,
              x: window.innerWidth / 2,
              y: 100,
              layer: 0,
              compoundType: 'covalent',
            };
            
            // Remove selected element tiles
            const newTiles = tiles.filter(t => !selectedTiles.includes(t.id) && t.id !== tileId);
            newTiles.push(compoundTile);
            const updatedTiles = updateFreeTilesAfterRemoval(newTiles);
            setTiles(updatedTiles);
            setCompoundTiles([...compoundTiles, compoundTile]);
            setSelectedTiles([]);
            setSelectedElements({});
            
            if (checkWinCondition(updatedTiles)) {
              setIsWon(true);
            }
          }
        }
      }
    }
  };

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading compounds...</div>;
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <GameStatus mode={mode} difficulty={difficulty} tilesRemaining={tiles.length} isWon={isWon} />
      
      <button
        onClick={() => setShowPeriodicTable(true)}
        style={{
          position: 'fixed',
          top: '10px',
          right: '10px',
          padding: '10px 20px',
          backgroundColor: '#2196F3',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          zIndex: 100,
          fontSize: '14px',
        }}
      >
        Periodic Table
      </button>
      
      <button
        onClick={onBack}
        style={{
          position: 'fixed',
          top: '10px',
          right: '150px',
          padding: '10px 20px',
          backgroundColor: '#757575',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          zIndex: 100,
          fontSize: '14px',
        }}
      >
        Back
      </button>

      <div style={{ paddingTop: '100px', position: 'relative', minHeight: 'calc(100vh - 100px)' }}>
        {tiles.map(tile => (
          <TileComponent key={tile.id} tile={tile} onClick={() => handleTileClick(tile.id)} />
        ))}
      </div>

      <PeriodicTableModal isOpen={showPeriodicTable} onClose={() => setShowPeriodicTable(false)} />
    </div>
  );
}

