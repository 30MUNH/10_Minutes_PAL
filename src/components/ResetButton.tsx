import React from 'react';
import { clearPrototypeStorage } from '../storage/persistence';

interface ResetButtonProps {
  onReset?: () => void;
}

export const ResetButton: React.FC<ResetButtonProps> = ({ onReset }) => {
  const handleReset = () => {
    clearPrototypeStorage();
    if (onReset) onReset();
    window.location.href = '/first-run';
  };

  return (
    <button
      onClick={handleReset}
      style={{
        padding: '6px 12px',
        background: '#fff',
        border: '1px solid #d1d5db',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '12px',
        color: '#4b5563',
      }}
    >
      🔄 Reset Prototype State
    </button>
  );
};
