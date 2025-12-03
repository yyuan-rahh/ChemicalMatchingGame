import React, { useState } from 'react';
import { ModeSelector } from './components/ModeSelector';
import { DifficultySelector } from './components/DifficultySelector';
import { GameBoard } from './components/GameBoard';
import { GameMode, Difficulty } from './types/game';

type Screen = 'mode' | 'difficulty' | 'game';

function App() {
  const [screen, setScreen] = useState<Screen>('mode');
  const [mode, setMode] = useState<GameMode | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  const handleModeSelect = (selectedMode: GameMode) => {
    setMode(selectedMode);
    setScreen('difficulty');
  };

  const handleDifficultySelect = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setScreen('game');
  };

  const handleBack = () => {
    if (screen === 'game') {
      setScreen('difficulty');
    } else if (screen === 'difficulty') {
      setScreen('mode');
    }
  };

  return (
    <div>
      {screen === 'mode' && <ModeSelector onSelect={handleModeSelect} />}
      {screen === 'difficulty' && <DifficultySelector onSelect={handleDifficultySelect} />}
      {screen === 'game' && mode && difficulty && (
        <GameBoard mode={mode} difficulty={difficulty} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;

