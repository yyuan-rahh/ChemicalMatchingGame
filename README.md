# Chemical Mahjong Matching Game

A Mahjong-style matching game where players match chemical compounds. Features ionic and covalent compounds with three difficulty levels.

## Features

- **Ionic Compounds**: Match oppositely charged ions to form compounds, then match with names (including Stock system for transition metals)
- **Covalent Compounds**: Select element tiles to form compounds, then match with names
- **Mixed Mode**: Play with both ionic and covalent compounds
- **Three Difficulty Levels**: Easy, Medium, and Hard with increasing complexity
- **Stock System**: Uses Stock nomenclature for transition metals (e.g., iron(II), iron(III))
- **Periodic Table Reference**: Quick reference for common ion charges
- **Mahjong Layout**: Classic pyramid layout with free tile detection

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend will:
- Create SQLite database on first run
- Seed with initial compounds
- Run on http://localhost:5000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on http://localhost:3000

## Database

The SQLite database (`backend/compounds.db`) contains:
- `ionic_compounds`: Ionic compounds with Stock names
- `covalent_compounds`: Covalent compounds with rarity
- `common_ions`: Ions for auto-generation
- `common_elements`: Elements for covalent generation

You can edit the database externally and reload compounds.

## Game Modes

- **Ionic**: Match ions by charge to form compounds
- **Covalent**: Select element tiles to form compounds
- **Mixed**: Both types in one game

## Difficulty Levels

- **Easy**: Simple compounds, 2-3 layers, ~30-40 tiles
- **Medium**: Moderate complexity, 3-4 layers, ~50-70 tiles
- **Hard**: Complex compounds including AP Chem challenges, 4-5 layers, ~80-100 tiles

