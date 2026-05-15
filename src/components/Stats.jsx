import React from 'react';

export default function Stats({ tears, totalGrowth, lastSaveTime }) {
  const formatTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="stats">
      <div className="stat-item">
        <span className="stat-label">Tears</span>
        <span className="stat-value">{tears.toLocaleString()}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Growth</span>
        <span className="stat-value">{totalGrowth.toLocaleString()}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Height</span>
        <span className="stat-value">{Math.floor(totalGrowth / 100) + 1}m</span>
      </div>
      <div className="stat-item small">
        <span className="stat-label">Last saved</span>
        <span className="stat-value">{formatTime(lastSaveTime)}</span>
      </div>
    </div>
  );
}
