import React from 'react';

interface Element {
  symbol: string;
  atomicNumber: number;
  charge?: string;
  color?: string;
}

const PERIODIC_TABLE: (Element | null)[][] = [
  // Row 1
  [{ symbol: 'H', atomicNumber: 1, charge: '1-', color: '#FF6B6B' }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, { symbol: 'He', atomicNumber: 2 }],
  // Row 2
  [{ symbol: 'Li', atomicNumber: 3, charge: '1+', color: '#FFB6C1' }, { symbol: 'Be', atomicNumber: 4, charge: '2+', color: '#87CEEB' }, null, null, null, null, null, null, null, null, null, null, { symbol: 'B', atomicNumber: 5 }, { symbol: 'C', atomicNumber: 6 }, { symbol: 'N', atomicNumber: 7, charge: '3-', color: '#D2B48C' }, { symbol: 'O', atomicNumber: 8, charge: '2-', color: '#FFA500' }, { symbol: 'F', atomicNumber: 9, charge: '1-', color: '#FF6B6B' }, { symbol: 'Ne', atomicNumber: 10 }],
  // Row 3
  [{ symbol: 'Na', atomicNumber: 11, charge: '1+', color: '#FFB6C1' }, { symbol: 'Mg', atomicNumber: 12, charge: '2+', color: '#87CEEB' }, null, null, null, null, null, null, null, null, null, null, { symbol: 'Al', atomicNumber: 13, charge: '3+', color: '#90EE90' }, { symbol: 'Si', atomicNumber: 14 }, { symbol: 'P', atomicNumber: 15, charge: '3-', color: '#D2B48C' }, { symbol: 'S', atomicNumber: 16, charge: '2-', color: '#FFA500' }, { symbol: 'Cl', atomicNumber: 17, charge: '1-', color: '#FF6B6B' }, { symbol: 'Ar', atomicNumber: 18 }],
  // Simplified - showing key elements
];

export function PeriodicTable() {
  return (
    <div style={{
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '8px',
      maxWidth: '900px',
      maxHeight: '80vh',
      overflow: 'auto',
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
        Periodic Table of the Elements – Common Ion Charges
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(18, 40px)', gap: '2px', justifyContent: 'center' }}>
        {PERIODIC_TABLE.flat().map((element, idx) => {
          if (!element) return <div key={idx} />;
          
          return (
            <div
              key={idx}
              style={{
                width: '40px',
                height: '50px',
                backgroundColor: element.color || '#f0f0f0',
                border: '1px solid #ccc',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                padding: '2px',
              }}
            >
              <div style={{ fontSize: '8px' }}>{element.atomicNumber}</div>
              <div style={{ fontWeight: 'bold', fontSize: '12px' }}>{element.symbol}</div>
              {element.charge && (
                <div style={{ fontSize: '8px' }}>{element.charge}</div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: '20px', fontSize: '12px' }}>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div><span style={{ backgroundColor: '#FFB6C1', padding: '4px 8px', borderRadius: '4px' }}>1+</span></div>
          <div><span style={{ backgroundColor: '#87CEEB', padding: '4px 8px', borderRadius: '4px' }}>2+</span></div>
          <div><span style={{ backgroundColor: '#90EE90', padding: '4px 8px', borderRadius: '4px' }}>3+</span></div>
          <div><span style={{ backgroundColor: '#FFA500', padding: '4px 8px', borderRadius: '4px' }}>2-</span></div>
          <div><span style={{ backgroundColor: '#D2B48C', padding: '4px 8px', borderRadius: '4px' }}>3-</span></div>
          <div><span style={{ backgroundColor: '#FF6B6B', padding: '4px 8px', borderRadius: '4px' }}>1-</span></div>
        </div>
      </div>
    </div>
  );
}

