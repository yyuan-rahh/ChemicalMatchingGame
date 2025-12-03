import React from 'react';
import { PeriodicTable } from './PeriodicTable';

interface PeriodicTableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PeriodicTableModal({ isOpen, onClose }: PeriodicTableModalProps) {
  if (!isOpen) return null;
  
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '30px',
            height: '30px',
            cursor: 'pointer',
            fontSize: '18px',
            zIndex: 1001,
          }}
        >
          ×
        </button>
        <PeriodicTable />
      </div>
    </div>
  );
}

