const STORAGE_KEY = 'world-tree-state';

export function loadTreeState() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return null;
  return JSON.parse(data);
}

export function saveTreeState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Calculate how many tears accrued during offline time
export function getOfflineTears(lastSaveTime) {
  if (!lastSaveTime) return 0;
  const now = Date.now();
  const secondsPassed = Math.floor((now - lastSaveTime) / 1000);
  return Math.max(0, secondsPassed); // 1 tear per second
}
