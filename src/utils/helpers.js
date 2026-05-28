// Debounce utility
export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// Get publisher category
export const getPublisherCategory = (publisher) => {
  if (!publisher) return 'Others';
  const p = publisher.toLowerCase();
  if (p.includes('marvel')) return 'Marvel Comics';
  if (p.includes('dc')) return 'DC Comics';
  return 'Others';
};

// Normalize stat value (0-100)
export const normalizeStat = (value) => {
  if (!value || value === 'null') return 0;
  return Math.min(100, Math.max(0, Number(value)));
};

// Get stat color based on value
export const getStatColor = (value) => {
  if (value >= 80) return '#22c55e';
  if (value >= 60) return '#eab308';
  if (value >= 40) return '#f97316';
  return '#ef4444';
};

// Truncate text
export const truncate = (text, maxLength = 80) => {
  if (!text || text === '-') return 'Unknown';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '…';
};

// Format aliases array
export const formatAliases = (aliases) => {
  if (!aliases || aliases.length === 0) return 'None';
  return aliases.join(', ');
};

// Get alignment badge color
export const getAlignmentColor = (alignment) => {
  switch (alignment?.toLowerCase()) {
    case 'good': return 'bg-green-500';
    case 'bad': return 'bg-red-500';
    case 'neutral': return 'bg-yellow-500';
    default: return 'bg-gray-500';
  }
};

// Simple hash for password (NOT for production — demo only)
export const hashPassword = (password) => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(36);
};
