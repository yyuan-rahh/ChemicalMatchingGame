import React from 'react';
import { Difficulty } from '../types/game';

interface DifficultySelectorProps {
  onSelect: (difficulty: Difficulty) => void;
}

export function DifficultySelector({ onSelect }: DifficultySelectorProps) {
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
      <h1>Select Difficulty</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => onSelect('easy')}
          style={{
            padding: '20px 40px',
            fontSize: '1.2em',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Easy
        </button>
        <button
          onClick={() => onSelect('medium')}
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
          Medium
        </button>
        <button
          onClick={() => onSelect('hard')}
          style={{
            padding: '20px 40px',
            fontSize: '1.2em',
            backgroundColor: '#F44336',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Hard
        </button>
      </div>
    </div>
  );
}

