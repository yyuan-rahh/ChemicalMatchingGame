# Quick Start Guide

## Where to Run Commands

All commands in this guide should be run in a **Terminal** (command line interface).

### Opening a Terminal

**On macOS:**
1. Press `Cmd + Space` to open Spotlight
2. Type "Terminal" and press Enter
3. Or go to: Applications → Utilities → Terminal
4. Or use iTerm2 (if installed)

**On Windows:**
1. Press `Windows Key + R`
2. Type `cmd` and press Enter (for Command Prompt)
3. Or type `powershell` and press Enter (for PowerShell)
4. Or search for "Command Prompt" or "PowerShell" in the Start menu

**On Linux:**
1. Press `Ctrl + Alt + T` (most distributions)
2. Or search for "Terminal" in your applications menu

### Understanding Command Prompts

When you see commands like:
```bash
cd backend
npm install
```

- These are run **one at a time** in your terminal
- Press `Enter` after typing each command
- Wait for each command to finish before running the next one
- Commands starting with `#` are comments (you don't need to type them)

### Navigation Tips

- `cd` = change directory (navigate to a folder)
- `cd ..` = go up one folder level
- `pwd` = print working directory (see where you are)
- `ls` (macOS/Linux) or `dir` (Windows) = list files in current folder

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installing Prerequisites

#### Option 1: Using Homebrew (Recommended for macOS/Linux)

1. **Install Homebrew** (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
   Follow the on-screen instructions. You may need to enter your password.

2. **Install Node.js** (which includes npm):
   ```bash
   brew install node
   ```

3. **Verify installation**:
   ```bash
   node --version
   npm --version
   ```
   You should see versions like `v20.x.x` for Node.js and `10.x.x` for npm.

#### Option 2: Using Node Version Manager (nvm) - Recommended for all platforms

**For macOS/Linux:**

1. **Install nvm**:
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```
   Or using wget:
   ```bash
   wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **Restart your terminal** or run:
   ```bash
   source ~/.bashrc
   ```
   Or for zsh:
   ```bash
   source ~/.zshrc
   ```

3. **Install Node.js**:
   ```bash
   nvm install 20
   nvm use 20
   ```

4. **Verify installation**:
   ```bash
   node --version
   npm --version
   ```

**For Windows:**

1. **Download nvm-windows** from: https://github.com/coreybutler/nvm-windows/releases
2. **Install the .exe file** (usually `nvm-setup.exe`)
3. **Open a new Command Prompt or PowerShell** (as Administrator)
4. **Install Node.js**:
   ```bash
   nvm install 20
   nvm use 20
   ```
5. **Verify installation**:
   ```bash
   node --version
   npm --version
   ```

#### Option 3: Direct Download (Windows/macOS)

**For Windows:**

1. **Visit**: https://nodejs.org/
2. **Download** the LTS (Long Term Support) version (v20.x.x or higher)
3. **Run the installer** (.msi file)
4. **Follow the installation wizard**:
   - Accept the license agreement
   - Choose installation location (default is fine)
   - Select "Add to PATH" option (should be checked by default)
   - Click "Install"
5. **Restart your computer** (recommended)
6. **Verify installation**:
   - Open Command Prompt or PowerShell
   - Run:
     ```bash
     node --version
     npm --version
     ```

**For macOS:**

1. **Visit**: https://nodejs.org/
2. **Download** the LTS version (.pkg file)
3. **Open the downloaded .pkg file**
4. **Follow the installation wizard**
5. **Verify installation**:
   ```bash
   node --version
   npm --version
   ```

#### Option 4: Using Package Managers

**For Ubuntu/Debian Linux:**
```bash
# Update package list
sudo apt update

# Install Node.js and npm
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

**For Fedora/RHEL Linux:**
```bash
# Install Node.js and npm
sudo dnf install nodejs npm

# Verify installation
node --version
npm --version
```

**For Arch Linux:**
```bash
# Install Node.js and npm
sudo pacman -S nodejs npm

# Verify installation
node --version
npm --version
```

### Troubleshooting Prerequisites

**If `node` command is not found:**
- Make sure Node.js is installed correctly
- Restart your terminal/command prompt
- Check if Node.js is in your PATH:
  - macOS/Linux: `echo $PATH`
  - Windows: `echo %PATH%`

**If npm version is outdated:**
```bash
npm install -g npm@latest
```

**If you need to update Node.js:**
- Using nvm: `nvm install 20 && nvm use 20`
- Using Homebrew: `brew upgrade node`
- Or reinstall using the method you originally used

**Verify you have the correct versions:**
- Node.js should be v18.0.0 or higher (v20.x.x recommended)
- npm comes bundled with Node.js (usually v9.x.x or higher)

## Setup Steps

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Initialize Database
```bash
npm run seed
```
This will create the SQLite database and seed it with compounds.

### 3. Start Backend Server
```bash
npm run dev
```
Backend will run on http://localhost:5000

### 4. Install Frontend Dependencies (in a new terminal)
```bash
cd frontend
npm install
```

### 5. Start Frontend Development Server
```bash
npm run dev
```
Frontend will run on http://localhost:3000

## Playing the Game

1. Select a game mode (Ionic, Covalent, or Mixed)
2. Select a difficulty level (Easy, Medium, Hard)
3. Match tiles according to the rules:
   - **Ionic**: Match oppositely charged ions (e.g., Na+ and Cl-) to form a compound, then match the compound with its name
   - **Covalent**: Select all element tiles needed (e.g., H, H, O for H2O) to form a compound, then match with name
4. Click the "Periodic Table" button in the top right for reference
5. Clear all tiles to win!

## Features

- **Stock System**: Hard mode includes transition metals with Stock nomenclature (e.g., iron(II), iron(III))
- **Multiple Oxidation States**: Hard mode includes tricky compounds like Fe2+ and Fe3+ in the same game
- **AP Chem Compounds**: Hard mode includes challenging binary covalent compounds
- **Rarity System**: Hard mode covalent compounds have varying rarity based on complexity

