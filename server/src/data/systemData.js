export const featureFlags = [
  { key: 'instant-settlement', label: 'Instant Settlement', enabled: true },
  { key: 'dark-mode', label: 'Dark Mode UI', enabled: true },
  { key: 'alpha-portfolio-risk', label: 'Portfolio Risk Engine v2', enabled: false }
];

export const auditLog = [
  {
    id: 'log1',
    message: 'Portfolio risk engine recalibrated',
    actor: 'system',
    createdAt: Date.now() - 1000 * 60 * 20
  },
  {
    id: 'log2',
    message: 'New P2P desk onboarded (Prime OTC)',
    actor: 'compliance',
    createdAt: Date.now() - 1000 * 60 * 90
  }
];

