/**
 * AP Chemistry Ionic Compounds Database
 * 
 * This file contains a comprehensive list of ionic compounds commonly found
 * on AP Chemistry exams. Each compound is broken down into its constituent
 * ions with their respective counts.
 * 
 * Compound Structure:
 * - formula: Chemical formula (e.g., "NaCl")
 * - name: Full compound name (e.g., "sodium chloride")
 * - ions: Array of ion objects with symbol and count
 *   - symbol: Ion symbol with Unicode superscript charges (e.g., "Na⁺", "Cl⁻")
 *   - count: Number of this ion required (e.g., 2 for Na₂SO₄)
 */

const COMPOUNDS = [
    // Simple binary compounds
    {
        formula: "NaCl",
        name: "sodium chloride",
        ions: [
            { symbol: "Na⁺", count: 1 },
            { symbol: "Cl⁻", count: 1 }
        ]
    },
    {
        formula: "KBr",
        name: "potassium bromide",
        ions: [
            { symbol: "K⁺", count: 1 },
            { symbol: "Br⁻", count: 1 }
        ]
    },
    {
        formula: "CaCl₂",
        name: "calcium chloride",
        ions: [
            { symbol: "Ca²⁺", count: 1 },
            { symbol: "Cl⁻", count: 2 }
        ]
    },
    {
        formula: "MgO",
        name: "magnesium oxide",
        ions: [
            { symbol: "Mg²⁺", count: 1 },
            { symbol: "O²⁻", count: 1 }
        ]
    },
    {
        formula: "Al₂O₃",
        name: "aluminum oxide",
        ions: [
            { symbol: "Al³⁺", count: 2 },
            { symbol: "O²⁻", count: 3 }
        ]
    },
    
    // Compounds with nitrate (NO₃⁻)
    {
        formula: "NaNO₃",
        name: "sodium nitrate",
        ions: [
            { symbol: "Na⁺", count: 1 },
            { symbol: "NO₃⁻", count: 1 }
        ]
    },
    {
        formula: "Ca(NO₃)₂",
        name: "calcium nitrate",
        ions: [
            { symbol: "Ca²⁺", count: 1 },
            { symbol: "NO₃⁻", count: 2 }
        ]
    },
    {
        formula: "Al(NO₃)₃",
        name: "aluminum nitrate",
        ions: [
            { symbol: "Al³⁺", count: 1 },
            { symbol: "NO₃⁻", count: 3 }
        ]
    },
    
    // Compounds with sulfate (SO₄²⁻)
    {
        formula: "Na₂SO₄",
        name: "sodium sulfate",
        ions: [
            { symbol: "Na⁺", count: 2 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "MgSO₄",
        name: "magnesium sulfate",
        ions: [
            { symbol: "Mg²⁺", count: 1 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "Al₂(SO₄)₃",
        name: "aluminum sulfate",
        ions: [
            { symbol: "Al³⁺", count: 2 },
            { symbol: "SO₄²⁻", count: 3 }
        ]
    },
    
    // Compounds with carbonate (CO₃²⁻)
    {
        formula: "Na₂CO₃",
        name: "sodium carbonate",
        ions: [
            { symbol: "Na⁺", count: 2 },
            { symbol: "CO₃²⁻", count: 1 }
        ]
    },
    {
        formula: "CaCO₃",
        name: "calcium carbonate",
        ions: [
            { symbol: "Ca²⁺", count: 1 },
            { symbol: "CO₃²⁻", count: 1 }
        ]
    },
    
    // Compounds with phosphate (PO₄³⁻)
    {
        formula: "Na₃PO₄",
        name: "sodium phosphate",
        ions: [
            { symbol: "Na⁺", count: 3 },
            { symbol: "PO₄³⁻", count: 1 }
        ]
    },
    {
        formula: "Ca₃(PO₄)₂",
        name: "calcium phosphate",
        ions: [
            { symbol: "Ca²⁺", count: 3 },
            { symbol: "PO₄³⁻", count: 2 }
        ]
    },
    
    // Compounds with hydroxide (OH⁻)
    {
        formula: "NaOH",
        name: "sodium hydroxide",
        ions: [
            { symbol: "Na⁺", count: 1 },
            { symbol: "OH⁻", count: 1 }
        ]
    },
    {
        formula: "Ca(OH)₂",
        name: "calcium hydroxide",
        ions: [
            { symbol: "Ca²⁺", count: 1 },
            { symbol: "OH⁻", count: 2 }
        ]
    },
    {
        formula: "Al(OH)₃",
        name: "aluminum hydroxide",
        ions: [
            { symbol: "Al³⁺", count: 1 },
            { symbol: "OH⁻", count: 3 }
        ]
    },
    
    // Compounds with ammonium (NH₄⁺)
    {
        formula: "NH₄Cl",
        name: "ammonium chloride",
        ions: [
            { symbol: "NH₄⁺", count: 1 },
            { symbol: "Cl⁻", count: 1 }
        ]
    },
    {
        formula: "NH₄NO₃",
        name: "ammonium nitrate",
        ions: [
            { symbol: "NH₄⁺", count: 1 },
            { symbol: "NO₃⁻", count: 1 }
        ]
    },
    {
        formula: "(NH₄)₂SO₄",
        name: "ammonium sulfate",
        ions: [
            { symbol: "NH₄⁺", count: 2 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    
    // Compounds with acetate (CH₃COO⁻)
    {
        formula: "NaCH₃COO",
        name: "sodium acetate",
        ions: [
            { symbol: "Na⁺", count: 1 },
            { symbol: "CH₃COO⁻", count: 1 }
        ]
    },
    {
        formula: "Sn(CH₃COO)₂",
        name: "tin(II) acetate",
        ions: [
            { symbol: "Sn²⁺", count: 1 },
            { symbol: "CH₃COO⁻", count: 2 }
        ]
    },
    
    // Transition metal compounds
    {
        formula: "FeCl₂",
        name: "iron(II) chloride",
        ions: [
            { symbol: "Fe²⁺", count: 1 },
            { symbol: "Cl⁻", count: 2 }
        ]
    },
    {
        formula: "FeCl₃",
        name: "iron(III) chloride",
        ions: [
            { symbol: "Fe³⁺", count: 1 },
            { symbol: "Cl⁻", count: 3 }
        ]
    },
    {
        formula: "CuSO₄",
        name: "copper(II) sulfate",
        ions: [
            { symbol: "Cu²⁺", count: 1 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "Zn(NO₃)₂",
        name: "zinc nitrate",
        ions: [
            { symbol: "Zn²⁺", count: 1 },
            { symbol: "NO₃⁻", count: 2 }
        ]
    },
    {
        formula: "AgNO₃",
        name: "silver nitrate",
        ions: [
            { symbol: "Ag⁺", count: 1 },
            { symbol: "NO₃⁻", count: 1 }
        ]
    },
    
    // Additional common compounds
    {
        formula: "K₂CO₃",
        name: "potassium carbonate",
        ions: [
            { symbol: "K⁺", count: 2 },
            { symbol: "CO₃²⁻", count: 1 }
        ]
    },
    {
        formula: "BaCl₂",
        name: "barium chloride",
        ions: [
            { symbol: "Ba²⁺", count: 1 },
            { symbol: "Cl⁻", count: 2 }
        ]
    },
    {
        formula: "Li₂SO₄",
        name: "lithium sulfate",
        ions: [
            { symbol: "Li⁺", count: 2 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "Sr(NO₃)₂",
        name: "strontium nitrate",
        ions: [
            { symbol: "Sr²⁺", count: 1 },
            { symbol: "NO₃⁻", count: 2 }
        ]
    },
    {
        formula: "K₃PO₄",
        name: "potassium phosphate",
        ions: [
            { symbol: "K⁺", count: 3 },
            { symbol: "PO₄³⁻", count: 1 }
        ]
    },
    {
        formula: "MgCl₂",
        name: "magnesium chloride",
        ions: [
            { symbol: "Mg²⁺", count: 1 },
            { symbol: "Cl⁻", count: 2 }
        ]
    },
    {
        formula: "CaSO₄",
        name: "calcium sulfate",
        ions: [
            { symbol: "Ca²⁺", count: 1 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "NaHCO₃",
        name: "sodium bicarbonate",
        ions: [
            { symbol: "Na⁺", count: 1 },
            { symbol: "HCO₃⁻", count: 1 }
        ]
    },
    {
        formula: "KOH",
        name: "potassium hydroxide",
        ions: [
            { symbol: "K⁺", count: 1 },
            { symbol: "OH⁻", count: 1 }
        ]
    },
    {
        formula: "NH₄OH",
        name: "ammonium hydroxide",
        ions: [
            { symbol: "NH₄⁺", count: 1 },
            { symbol: "OH⁻", count: 1 }
        ]
    },
    {
        formula: "FeSO₄",
        name: "iron(II) sulfate",
        ions: [
            { symbol: "Fe²⁺", count: 1 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "CuCl₂",
        name: "copper(II) chloride",
        ions: [
            { symbol: "Cu²⁺", count: 1 },
            { symbol: "Cl⁻", count: 2 }
        ]
    },
    {
        formula: "ZnSO₄",
        name: "zinc sulfate",
        ions: [
            { symbol: "Zn²⁺", count: 1 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "Pb(NO₃)₂",
        name: "lead(II) nitrate",
        ions: [
            { symbol: "Pb²⁺", count: 1 },
            { symbol: "NO₃⁻", count: 2 }
        ]
    },
    {
        formula: "NiCl₂",
        name: "nickel(II) chloride",
        ions: [
            { symbol: "Ni²⁺", count: 1 },
            { symbol: "Cl⁻", count: 2 }
        ]
    },
    {
        formula: "Co(NO₃)₂",
        name: "cobalt(II) nitrate",
        ions: [
            { symbol: "Co²⁺", count: 1 },
            { symbol: "NO₃⁻", count: 2 }
        ]
    },
    {
        formula: "MnSO₄",
        name: "manganese(II) sulfate",
        ions: [
            { symbol: "Mn²⁺", count: 1 },
            { symbol: "SO₄²⁻", count: 1 }
        ]
    },
    {
        formula: "CrCl₃",
        name: "chromium(III) chloride",
        ions: [
            { symbol: "Cr³⁺", count: 1 },
            { symbol: "Cl⁻", count: 3 }
        ]
    }
];

