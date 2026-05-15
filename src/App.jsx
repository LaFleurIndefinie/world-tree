import React, { useState, useEffect, useCallback } from 'react';
import Tree from './components/Tree';
import Stats from './components/Stats';
import GiveTearsButton from './components/GiveTearsButton';
import { loadTreeState, saveTreeState, getOfflineTears } from './utils/storage';

export default function App() {
  const [tears, setTears] = useState(0);
  const [totalGrowth, setTotalGrowth] = useState(0);
  const [lastUsed, setLastUsed] = useState(null);
  const [lastSaveTime, setLastSaveTime] = useState(null);
  const [offlineGained, setOfflineGained] = useState(0);
  const [lastGiftAmount, setLastGiftAmount] = useState(0);

  // Load saved state on mount
  useEffect(() => {
    const saved = loadTreeState();
    if (saved) {
      const offline = getOfflineTears(saved.lastSaveTime);
      setTears(saved.tears + offline);
      setTotalGrowth(saved.totalGrowth + offline);
      setLastUsed(saved.lastUsed);
      setLastSaveTime(saved.lastSaveTime);
      if (offline > 0) {
        setOfflineGained(offline);
        setTimeout(() => setOfflineGained(0), 3000);
      }
    }
  }, []);

  // Save state periodically and on change
  useEffect(() => {
    const save = () => {
      const now = Date.now();
      saveTreeState({ tears, totalGrowth, lastUsed, lastSaveTime: now });
      setLastSaveTime(now);
    };
    save();
    const interval = setInterval(save, 5000);
    return () => clearInterval(interval);
  }, [tears, totalGrowth, lastUsed]);

  // Passive tear accumulation (+1/second)
  useEffect(() => {
    const interval = setInterval(() => {
      setTears(t => t + 1);
      setTotalGrowth(g => g + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Save on window close
  useEffect(() => {
    const handleBeforeUnload = () => {
      saveTreeState({ tears, totalGrowth, lastUsed, lastSaveTime: Date.now() });
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [tears, totalGrowth, lastUsed]);

  const handleGiveTears = useCallback(() => {
    // Random tears between 1 and 100
    const amount = Math.floor(Math.random() * 100) + 1;
    setTears(t => t + amount);
    setTotalGrowth(g => g + amount);
    setLastUsed(Date.now());
    setLastGiftAmount(amount);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>World Tree</h1>
        <p className="subtitle">+1 tear / second</p>
      </header>

      {offlineGained > 0 && (
        <div className="offline-notification">
          +{offlineGained.toLocaleString()} tears while away!
        </div>
      )}

      {lastGiftAmount > 0 && (
        <div className="gift-notification">
          +{lastGiftAmount} tears!
        </div>
      )}

      <Tree tears={tears} totalGrowth={totalGrowth} />

      <Stats
        tears={tears}
        totalGrowth={totalGrowth}
        lastSaveTime={lastSaveTime}
      />

      <GiveTearsButton
        onGiveTears={handleGiveTears}
        lastUsed={lastUsed}
      />
    </div>
  );
}
