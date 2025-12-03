import React from 'react';
import { GameMode, Difficulty } from '../types/game';

interface GameStatusProps {
  mode: GameMode;
  difficulty: Difficulty;
  tilesRemaining: number;
  isWon: boolean;
}

export function GameStatus({ mode, difficulty, tilesRemaining, isWon }: GameStatusProps) {
  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      left: '10px',
      padding: '15px',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      zIndex: 100,
    }}>
      <div style={{ marginBottom: '8px' }}>
        <strong>Mode:</strong> {mode.charAt(0).toUpperCase() + mode.slice(1)}
      </div>
      <div style={{ marginBottom: '8px' }}>
        <strong>Difficulty:</strong> {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
      </div>
      <div style={{ marginBottom: '8px' }}>
        <strong>Tiles Remaining:</strong> {tilesRemaining}
      </div>
      {isWon && (
        <div style={{
          color: '#4CAF50',
          fontWeight: 'bold',
          fontSize: '1.2em',
          marginTop: '10px',
        }}>
          🎉 You Win! 🎉
        </div>
      )}
    </div>
  );
}

