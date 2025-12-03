import React from 'react';
import { GameMode } from '../types/game';

interface ModeSelectorProps {
  onSelect: (mode: GameMode) => void;
}

export function ModeSelector({ onSelect }: ModeSelectorProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '20px',
      backgroundColor: '#f5f5f5',
    }}>
      <h1 style={{ fontSize: '2.5em', marginBottom: '20px' }}>Chemical Mahjong</h1>
      <h2>Select Game Mode</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => onSelect('ionic')}
          style={{
            padding: '20px 40px',
            fontSize: '1.2em',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Ionic Compounds
        </button>
        <button
          onClick={() => onSelect('covalent')}
          style={{
            padding: '20px 40px',
            fontSize: '1.2em',
            backgroundColor: '#FF9800',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Covalent Compounds
        </button>
        <button
          onClick={() => onSelect('mixed')}
          style={{
            padding: '20px 40px',
            fontSize: '1.2em',
            backgroundColor: '#9C27B0',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Mixed Mode
        </button>
      </div>
    </div>
  );
}

