import React from 'react';

interface ChemicalNotationProps {
  text: string;
  className?: string;
}

export function ChemicalNotation({ text, className }: ChemicalNotationProps) {
  const formatText = (str: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;
    
    // Handle superscripts (charges)
    const superscriptRegex = /(\d*)([+-])/g;
    let lastIndex = 0;
    let match;
    
    while ((match = superscriptRegex.exec(str)) !== null) {
      if (match.index > lastIndex) {
        parts.push(str.substring(lastIndex, match.index));
      }
      
      const num = match[1];
      const sign = match[2];
      parts.push(
        <sup key={`sup-${currentIndex}`}>
          {num && num}
          {sign}
        </sup>
      );
      
      lastIndex = match.index + match[0].length;
      currentIndex++;
    }
    
    if (lastIndex < str.length) {
      parts.push(str.substring(lastIndex));
    }
    
    // Handle subscripts (numbers in formulas)
    const result: React.ReactNode[] = [];
    parts.forEach((part, idx) => {
      if (typeof part === 'string') {
        const subscriptRegex = /(\d+)(?=[A-Z]|$)/g;
        let subLastIndex = 0;
        let subMatch;
        
        while ((subMatch = subscriptRegex.exec(part)) !== null) {
          if (subMatch.index > subLastIndex) {
            result.push(part.substring(subLastIndex, subMatch.index));
          }
          result.push(<sub key={`sub-${idx}-${subMatch.index}`}>{subMatch[1]}</sub>);
          subLastIndex = subMatch.index + subMatch[0].length;
        }
        
        if (subLastIndex < part.length) {
          result.push(part.substring(subLastIndex));
        }
      } else {
        result.push(part);
      }
    });
    
    return result.length > 0 ? result : [text];
  };
  
  return <span className={className}>{formatText(text)}</span>;
}

