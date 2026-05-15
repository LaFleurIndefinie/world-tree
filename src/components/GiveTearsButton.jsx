import React, { useState, useEffect } from 'react';

const COOLDOWN_MS = 60 * 60 * 1000; // 1 hour

export default function GiveTearsButton({ onGiveTears, lastUsed }) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const updateRemaining = () => {
      if (!lastUsed) {
        setRemaining(0);
        return;
      }
      const elapsed = Date.now() - lastUsed;
      const left = Math.max(0, COOLDOWN_MS - elapsed);
      setRemaining(left);
    };

    updateRemaining();
    const interval = setInterval(updateRemaining, 1000);
    return () => clearInterval(interval);
  }, [lastUsed]);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const canUse = remaining === 0;

  return (
    <div className="button-container">
      <button
        className={`give-tears-btn ${canUse ? 'ready' : 'cooldown'}`}
        onClick={onGiveTears}
        disabled={!canUse}
      >
        <span className="btn-icon">{canUse ? '💧' : '⏳'}</span>
        <span className="btn-text">
          {canUse ? 'Give Tears' : formatTime(remaining)}
        </span>
      </button>
      <div className="cooldown-hint">
        {canUse ? 'Give 1-100 tears to your tree' : 'Next gift in'}
      </div>
    </div>
  );
}
