import React from 'react';
import { Tile as TileType } from '../types/game';
import { ChemicalNotation } from './ChemicalNotation';

interface TileProps {
  tile: TileType;
  onClick: () => void;
}

export function Tile({ tile, onClick }: TileProps) {
  const isClickable = tile.isFree && !tile.isSelected;
  
  return (
    <button
      onClick={onClick}
      disabled={!isClickable}
      style={{
        position: 'absolute',
        left: `${tile.x}px`,
        top: `${tile.y}px`,
        width: '70px',
        height: '90px',
        padding: '8px',
        backgroundColor: tile.isSelected ? '#4CAF50' : tile.isFree ? '#fff' : '#ccc',
        border: `2px solid ${tile.isSelected ? '#2E7D32' : tile.isFree ? '#333' : '#999'}`,
        borderRadius: '8px',
        cursor: isClickable ? 'pointer' : 'not-allowed',
        opacity: tile.isFree ? 1 : 0.6,
        fontSize: tile.type === 'compound' ? '12px' : '14px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        boxShadow: tile.isSelected ? '0 0 10px rgba(76, 175, 80, 0.5)' : '0 2px 4px rgba(0,0,0,0.2)',
        transition: 'all 0.2s',
      }}
    >
      <ChemicalNotation text={tile.content} />
    </button>
  );
}

