# Chemical Mahjong Matching Game

A web-based Mahjong solitaire game where players match ionic compound components (ions and compound names) to clear the board.

## Game Rules

1. **Pyramid Layout**: Tiles are arranged in a pyramid format with overlapping layers
2. **Free Tiles**: Only tiles with no tiles above them can be clicked
3. **Lifting Tiles**: Click a free tile to lift it up
4. **Matching**: To match and remove tiles:
   - Lift all required ions for a compound with exact counts
   - Lift the corresponding compound name tile
   - All matched tiles disappear together
5. **Win Condition**: Clear all tiles from the board

## Features

- 40+ AP Chemistry ionic compounds
- Support for polyatomic ions (NO₃⁻, SO₄²⁻, CO₃²⁻, etc.)
- Stopwatch timer (starts on first click, stops on win)
- Visual feedback for lifted and blocked tiles
- Responsive design

## Setup

1. Open `index.html` in a web browser
2. No build process or dependencies required (pure vanilla JavaScript)

## File Structure

- `index.html` - Main HTML structure
- `styles.css` - Styling and animations
- `game.js` - Core game logic
- `compounds.js` - Compound database with ion breakdowns
- `README.md` - This file

## How to Play

1. Click on free tiles (not grayed out) to lift them
2. Match all ions for a compound with the compound name tile
3. Matched tiles will disappear automatically
4. Continue until all tiles are cleared

## Technical Notes

- Uses Unicode superscript for ion charges (Na⁺, Cl⁻, SO₄²⁻)
- Pure vanilla JavaScript (no frameworks)
- CSS Grid/Flexbox for layout
- Event delegation for tile clicks

