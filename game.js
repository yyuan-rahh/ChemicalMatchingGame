/**
 * Chemical Mahjong Game Logic
 * 
 * This file contains all the core game logic including:
 * - Tile management and pyramid generation
 * - Free tile detection (tiles with no tiles above them)
 * - Click handling and tile lifting
 * - Matching logic (ions + name tile)
 * - Stopwatch functionality
 * - Win condition checking
 */

// Game state variables
let tiles = []; // Array of all tile objects on the board
let gameStarted = false; // Whether the game has started (for stopwatch)
let stopwatchInterval = null; // Interval ID for stopwatch updates
let stopwatchSeconds = 0; // Elapsed time in seconds

/**
 * Tile Object Structure:
 * - id: Unique identifier
 * - symbol: Display text (ion symbol or compound name)
 * - tileType: "ion" or "name"
 * - compoundId: Index in COMPOUNDS array (for name tiles) or null (for ion tiles)
 * - ionSymbol: Ion symbol if tileType is "ion" (for matching)
 * - row: Row position in pyramid (0 = top)
 * - col: Column position in row
 * - isLifted: Whether tile is currently lifted
 * - isFree: Whether tile can be clicked (no tiles above it)
 * - element: DOM element reference
 */

/**
 * Initialize the game when page loads
 */
function initGame() {
    // Generate pyramid with tiles
    generatePyramid();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update initial free tile states
    updateFreeTiles();
    
    // Reset game state
    resetGame();
}

/**
 * Generate the classic Mahjong layout with tiles
 * Layout structure:
 * 1. 8x8 grid (bottom layer)
 * 2. 6x6 grid centered on 8x8
 * 3. 4x4 grid centered on 6x6
 * 4. 2x2 grid centered on 4x4
 * 5. 1 tile centered on 2x2
 * 6. Additional tiles:
 *    - 2 tiles horizontally adjacent to each of the 4 corners of bottom 8x8 (8 tiles)
 *    - 4 tiles on center of each side (16 tiles, 4 per side)
 *    - 2 tiles in center of those
 *    - 3 tiles next to center
 * Creates multiple sets of compounds (e.g., 3 sets of each compound)
 */
function generatePyramid() {
    const pyramidContainer = document.getElementById('pyramidContainer');
    pyramidContainer.innerHTML = ''; // Clear existing tiles
    
    tiles = []; // Reset tiles array
    
    // Number of sets of each compound to create
    const setsPerCompound = 3; // Creates 3 sets of each compound
    
    // Generate tiles for each compound set
    let tileId = 0;
    const allTilesToPlace = [];
    
    // Create tiles for multiple sets of compounds
    for (let set = 0; set < setsPerCompound; set++) {
        COMPOUNDS.forEach((compound, compoundIndex) => {
            // Create ion tiles for this compound
            compound.ions.forEach(ion => {
                for (let i = 0; i < ion.count; i++) {
                    allTilesToPlace.push({
                        id: tileId++,
                        symbol: ion.symbol,
                        tileType: 'ion',
                        compoundId: null,
                        ionSymbol: ion.symbol,
                        isLifted: false,
                        isFree: false
                    });
                }
            });
            
            // Create name tile for this compound
            allTilesToPlace.push({
                id: tileId++,
                symbol: compound.name,
                tileType: 'name',
                compoundId: compoundIndex,
                ionSymbol: null,
                isLifted: false,
                isFree: false
            });
        });
    }
    
    // Shuffle tiles for random placement
    shuffleArray(allTilesToPlace);
    
    // Create grid-based layout positions
    // Using a coordinate system where (0,0) is top-left
    // Grid size: 16x16 to accommodate all tiles with proper spacing
    const gridSize = 16;
    const tilePositions = [];
    let tileIndex = 0;
    
    // Helper function to add tile at grid position (integer coordinates only)
    function addTileAtPosition(x, y, layer) {
        if (tileIndex >= allTilesToPlace.length) return false;
        const tileData = allTilesToPlace[tileIndex++];
        tileData.gridX = Math.round(x); // Ensure integer
        tileData.gridY = Math.round(y); // Ensure integer
        tileData.layer = layer; // Layer number (higher = on top)
        tilePositions.push(tileData);
        return true;
    }
    
    // Calculate offsets to center grids
    const offset8x8 = Math.floor((gridSize - 8) / 2); // Center 8x8 in 16x16 grid (starts at 4)
    const offset6x6 = Math.floor((gridSize - 6) / 2); // Center 6x6 (starts at 5)
    const offset4x4 = Math.floor((gridSize - 4) / 2); // Center 4x4 (starts at 6)
    const offset2x2 = Math.floor((gridSize - 2) / 2); // Center 2x2 (starts at 7)
    const centerGrid = Math.floor(gridSize / 2); // Center position (7 or 8)
    
    // Layer 1: 8x8 grid (bottom layer, layer 0)
    for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
            if (!addTileAtPosition(offset8x8 + x, offset8x8 + y, 0)) break;
        }
        if (tileIndex >= allTilesToPlace.length) break;
    }
    
    // Layer 2: 6x6 grid centered on 8x8 (layer 1)
    for (let y = 0; y < 6; y++) {
        for (let x = 0; x < 6; x++) {
            if (!addTileAtPosition(offset6x6 + x, offset6x6 + y, 1)) break;
        }
        if (tileIndex >= allTilesToPlace.length) break;
    }
    
    // Layer 3: 4x4 grid centered on 6x6 (layer 2)
    for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
            if (!addTileAtPosition(offset4x4 + x, offset4x4 + y, 2)) break;
        }
        if (tileIndex >= allTilesToPlace.length) break;
    }
    
    // Layer 4: 2x2 grid centered on 4x4 (layer 3)
    for (let y = 0; y < 2; y++) {
        for (let x = 0; x < 2; x++) {
            if (!addTileAtPosition(offset2x2 + x, offset2x2 + y, 3)) break;
        }
        if (tileIndex >= allTilesToPlace.length) break;
    }
    
    // Layer 5: 1 tile centered on 2x2 (layer 4)
    addTileAtPosition(centerGrid, centerGrid, 4);
    
    // Additional tiles on bottom layer (layer 0)
    // Two tiles horizontally adjacent to each of the 4 corners of 8x8 (8 tiles total)
    const corners = [
        [offset8x8 - 2, offset8x8],         // Top-left: left of corner
        [offset8x8 - 1, offset8x8],         // Top-left: left of corner
        [offset8x8 + 7, offset8x8],         // Top-right: right of corner
        [offset8x8 + 8, offset8x8],          // Top-right: right of corner
        [offset8x8, offset8x8 - 2],         // Top-left: above corner
        [offset8x8, offset8x8 - 1],         // Top-left: above corner
        [offset8x8 + 7, offset8x8 - 2],      // Top-right: above corner
        [offset8x8 + 7, offset8x8 - 1],     // Top-right: above corner
        [offset8x8 - 2, offset8x8 + 7],     // Bottom-left: left of corner
        [offset8x8 - 1, offset8x8 + 7],     // Bottom-left: left of corner
        [offset8x8 + 7, offset8x8 + 7],     // Bottom-right: right of corner
        [offset8x8 + 8, offset8x8 + 7],     // Bottom-right: right of corner
        [offset8x8, offset8x8 + 7],         // Bottom-left: below corner
        [offset8x8, offset8x8 + 8],         // Bottom-left: below corner
        [offset8x8 + 7, offset8x8 + 7],     // Bottom-right: below corner
        [offset8x8 + 7, offset8x8 + 8]      // Bottom-right: below corner
    ];
    // Take first 8 corner positions (2 per corner)
    for (let i = 0; i < 8 && tileIndex < allTilesToPlace.length; i++) {
        addTileAtPosition(corners[i][0], corners[i][1], 0);
    }
    
    // Four tiles on center of each side of the layout (16 tiles, 4 per side)
    const center8 = offset8x8 + 3; // Center column/row of 8x8 grid
    
    // Top side (4 tiles centered)
    addTileAtPosition(center8 - 2, offset8x8 - 2, 0);
    addTileAtPosition(center8 - 1, offset8x8 - 2, 0);
    addTileAtPosition(center8, offset8x8 - 2, 0);
    addTileAtPosition(center8 + 1, offset8x8 - 2, 0);
    
    // Bottom side (4 tiles centered)
    addTileAtPosition(center8 - 2, offset8x8 + 8, 0);
    addTileAtPosition(center8 - 1, offset8x8 + 8, 0);
    addTileAtPosition(center8, offset8x8 + 8, 0);
    addTileAtPosition(center8 + 1, offset8x8 + 8, 0);
    
    // Left side (4 tiles centered)
    addTileAtPosition(offset8x8 - 2, center8 - 2, 0);
    addTileAtPosition(offset8x8 - 2, center8 - 1, 0);
    addTileAtPosition(offset8x8 - 2, center8, 0);
    addTileAtPosition(offset8x8 - 2, center8 + 1, 0);
    
    // Right side (4 tiles centered)
    addTileAtPosition(offset8x8 + 8, center8 - 2, 0);
    addTileAtPosition(offset8x8 + 8, center8 - 1, 0);
    addTileAtPosition(offset8x8 + 8, center8, 0);
    addTileAtPosition(offset8x8 + 8, center8 + 1, 0);
    
    // Two tiles in center of those side tiles (layer 1, on top of side tiles)
    // Place these vertically centered
    addTileAtPosition(centerGrid, centerGrid - 1, 1);
    addTileAtPosition(centerGrid, centerGrid + 1, 1);
    
    // Three tiles next to center (layer 1, horizontally, avoiding the center tile at layer 4)
    addTileAtPosition(centerGrid - 2, centerGrid, 1);
    addTileAtPosition(centerGrid - 1, centerGrid, 1);
    addTileAtPosition(centerGrid + 1, centerGrid, 1);
    
    // Create DOM elements and position tiles
    // Use CSS Grid for positioning
    pyramidContainer.style.display = 'grid';
    pyramidContainer.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    pyramidContainer.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;
    pyramidContainer.style.gap = '2px';
    
    tilePositions.forEach(tileData => {
        // Create DOM element for tile
        const tileElement = document.createElement('div');
        tileElement.className = `tile ${tileData.tileType}-tile`;
        tileElement.id = `tile-${tileData.id}`;
        tileElement.textContent = tileData.symbol;
        tileElement.dataset.tileId = tileData.id;
        
        // Position using grid
        tileElement.style.gridColumn = tileData.gridX + 1;
        tileElement.style.gridRow = tileData.gridY + 1;
        
        // Add z-index based on layer (higher layer = higher z-index)
        tileElement.style.zIndex = tileData.layer;
        
        tileData.element = tileElement;
        pyramidContainer.appendChild(tileElement);
        tiles.push(tileData);
    });
}

/**
 * Shuffle array using Fisher-Yates algorithm
 * Used to randomize tile placement
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/**
 * Update which tiles are free (can be clicked)
 * A tile is free if there are no tiles above it in the pyramid
 * Tiles can only be lifted/removed when there are no tiles above them
 * For grid-based layout: check if any tile with higher layer is at same grid position
 */
function updateFreeTiles() {
    tiles.forEach(tile => {
        // Check if any tile is above this one
        // A tile is above if it has a higher layer number and occupies the same grid position
        // In classic mahjong, tiles above cover the tiles below them
        
        const hasTileAbove = tiles.some(otherTile => {
            // Skip if same tile
            if (otherTile.id === tile.id) {
                return false;
            }
            
            // Tile is above if it has higher layer and overlaps this tile's position
            // In classic mahjong, tiles above cover tiles below at the same grid position
            if (otherTile.layer > tile.layer) {
                // Check if tiles are at the same grid position
                // Tiles overlap if they occupy the same grid cell
                return tile.gridX === otherTile.gridX && tile.gridY === otherTile.gridY;
            }
            
            return false;
        });
        
        tile.isFree = !hasTileAbove;
        
        // Update visual state
        if (tile.element) {
            if (tile.isFree) {
                tile.element.classList.remove('blocked');
            } else {
                tile.element.classList.add('blocked');
            }
        }
    });
}

/**
 * Set up event listeners for game interactions
 */
function setupEventListeners() {
    // Click handler for tiles (using event delegation)
    const pyramidContainer = document.getElementById('pyramidContainer');
    pyramidContainer.addEventListener('click', handleTileClick);
    
    // Restart button handler
    const restartButton = document.getElementById('restartButton');
    restartButton.addEventListener('click', () => {
        resetGame();
        generatePyramid();
        updateFreeTiles();
    });
}

/**
 * Handle tile click events
 * Only allows clicking on free tiles (prevent clicking blocked tiles)
 * Toggle tile lift state for free tiles only
 */
function handleTileClick(event) {
    const tileElement = event.target.closest('.tile');
    if (!tileElement) return;
    
    const tileId = parseInt(tileElement.dataset.tileId);
    const tile = tiles.find(t => t.id === tileId);
    
    if (!tile || !tile.isFree) return; // Can't click blocked tiles
    
    // Start stopwatch on first click
    if (!gameStarted) {
        startStopwatch();
        gameStarted = true;
        updateGameStatus('Playing');
    }
    
    // Toggle lift state
    tile.isLifted = !tile.isLifted;
    
    // Update visual state
    if (tile.isLifted) {
        tileElement.classList.add('lifted');
    } else {
        tileElement.classList.remove('lifted');
    }
    
    // Check for matches after lifting
    checkForMatches();
}

/**
 * Check if currently lifted tiles form a complete compound match
 * Requires: all required ions with EXACT counts + name tile
 * When multiple compounds could match, match the first compound whose requirements are met
 */
function checkForMatches() {
    // Get all currently lifted tiles
    const liftedTiles = tiles.filter(t => t.isLifted);
    
    if (liftedTiles.length === 0) return;
    
    // Separate lifted ions and name tiles
    const liftedIons = liftedTiles.filter(t => t.tileType === 'ion');
    const liftedNames = liftedTiles.filter(t => t.tileType === 'name');
    
    // Check each compound to see if it matches (first match wins)
    for (let compoundIndex = 0; compoundIndex < COMPOUNDS.length; compoundIndex++) {
        const compound = COMPOUNDS[compoundIndex];
        
        // Check if the name tile for this compound is lifted
        const nameTileLifted = liftedNames.some(t => t.compoundId === compoundIndex);
        if (!nameTileLifted) continue;
        
        // Check if all required ions are lifted with EXACT counts (no extra ions allowed)
        let allIonsMatch = true;
        const matchedIonTiles = [];
        const usedIonIds = new Set(); // Track which ion tiles we've already matched
        
        for (const requiredIon of compound.ions) {
            // Find matching ion tiles that haven't been used yet
            const matchingTiles = liftedIons.filter(t => 
                t.ionSymbol === requiredIon.symbol && !usedIonIds.has(t.id)
            );
            
            // Must match exact count (no extra ions allowed)
            if (matchingTiles.length < requiredIon.count) {
                allIonsMatch = false;
                break;
            }
            
            // Use exactly the required count
            const tilesToUse = matchingTiles.slice(0, requiredIon.count);
            tilesToUse.forEach(t => usedIonIds.add(t.id));
            matchedIonTiles.push(...tilesToUse);
        }
        
        // If all ions match with exact counts and name tile is lifted, remove matched tiles
        if (allIonsMatch && matchedIonTiles.length > 0) {
            const nameTile = liftedNames.find(t => t.compoundId === compoundIndex);
            
            // Remove all matched tiles
            removeTiles([...matchedIonTiles, nameTile]);
            
            // Check win condition
            checkWinCondition();
            return; // Only match one compound at a time (first match wins)
        }
    }
}

/**
 * Remove matched tiles from the board
 * Updates free tile states after removal (tiles above removed tiles become free)
 */
function removeTiles(tilesToRemove) {
    tilesToRemove.forEach(tile => {
        // Remove from DOM
        if (tile.element && tile.element.parentNode) {
            tile.element.parentNode.removeChild(tile.element);
        }
        
        // Remove from tiles array
        const index = tiles.indexOf(tile);
        if (index > -1) {
            tiles.splice(index, 1);
        }
    });
    
    // Update which tiles are now free (tiles above removed tiles become free)
    updateFreeTiles();
}

/**
 * Check if player has won (all tiles cleared)
 */
function checkWinCondition() {
    if (tiles.length === 0) {
        // Player won!
        stopStopwatch();
        updateGameStatus('You Win!');
    }
}

/**
 * Start the stopwatch timer
 * Timer starts when first tile is clicked/game begins
 */
function startStopwatch() {
    stopwatchSeconds = 0;
    updateStopwatchDisplay();
    
    stopwatchInterval = setInterval(() => {
        stopwatchSeconds++;
        updateStopwatchDisplay();
    }, 1000); // Update every second
}

/**
 * Stop the stopwatch timer
 * Timer stops when all tiles are cleared
 */
function stopStopwatch() {
    if (stopwatchInterval) {
        clearInterval(stopwatchInterval);
        stopwatchInterval = null;
    }
}

/**
 * Update the stopwatch display (MM:SS format)
 */
function updateStopwatchDisplay() {
    const minutes = Math.floor(stopwatchSeconds / 60);
    const seconds = stopwatchSeconds % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const stopwatchElement = document.getElementById('stopwatch');
    if (stopwatchElement) {
        stopwatchElement.textContent = display;
    }
}

/**
 * Update game status display
 */
function updateGameStatus(status) {
    const statusElement = document.getElementById('gameStatus');
    if (statusElement) {
        statusElement.textContent = status;
    }
}

/**
 * Reset game state (reset stopwatch, regenerate pyramid)
 */
function resetGame() {
    gameStarted = false;
    stopStopwatch();
    stopwatchSeconds = 0;
    updateStopwatchDisplay();
    updateGameStatus('Ready to play');
    
    // Reset all tile lift states
    tiles.forEach(tile => {
        tile.isLifted = false;
        if (tile.element) {
            tile.element.classList.remove('lifted');
        }
    });
}

// Initialize game when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}

