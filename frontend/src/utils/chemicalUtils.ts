// Format chemical notation with superscripts/subscripts
export function formatChemicalNotation(text: string): string {
  return text
    .replace(/\^(\d+)/g, '<sup>$1</sup>')
    .replace(/(\d+)(?=[A-Z])/g, '<sub>$1</sub>')
    .replace(/([A-Z][a-z]?)(\d*)([+-])/g, (match, element, num, sign) => {
      const superscript = num ? `<sup>${num}${sign}</sup>` : `<sup>${sign}</sup>`;
      return `${element}${superscript}`;
    });
}

// Parse charge from ion
export function parseCharge(ion: string): number {
  if (ion.includes('+')) {
    const match = ion.match(/(\d*)\+$/);
    return match ? parseInt(match[1] || '1') : 0;
  } else if (ion.includes('-')) {
    const match = ion.match(/(\d*)-$/);
    return match ? -parseInt(match[1] || '1') : 0;
  }
  return 0;
}

// Check if two ions can form a compound (opposite charges)
export function canFormIonicCompound(ion1: string, ion2: string): boolean {
  const charge1 = parseCharge(ion1);
  const charge2 = parseCharge(ion2);
  return (charge1 > 0 && charge2 < 0) || (charge1 < 0 && charge2 > 0);
}

// Parse element composition from JSON string
export function parseElementComposition(composition: string): Record<string, number> {
  try {
    return JSON.parse(composition);
  } catch {
    return {};
  }
}

// Check if selected elements match covalent compound composition
export function matchCovalentComposition(
  selectedElements: Record<string, number>,
  compoundComposition: Record<string, number>
): boolean {
  for (const [element, count] of Object.entries(compoundComposition)) {
    if (selectedElements[element] !== count) {
      return false;
    }
  }
  for (const [element, count] of Object.entries(selectedElements)) {
    if (!compoundComposition[element] || compoundComposition[element] !== count) {
      return false;
    }
  }
  return true;
}

