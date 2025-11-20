export const supportTickets = [
  {
    id: 's1',
    subject: 'Withdrawal delay on USD wire',
    priority: 'high',
    status: 'investigating',
    updatedAt: Date.now() - 1000 * 60 * 55,
    owner: 'Operations',
    messages: 4
  },
  {
    id: 's2',
    subject: 'Question about portfolio margin limits',
    priority: 'medium',
    status: 'waiting-user',
    updatedAt: Date.now() - 1000 * 60 * 120,
    owner: 'Prime Desk',
    messages: 2
  },
  {
    id: 's3',
    subject: 'Whitelist request for corporate wallet',
    priority: 'low',
    status: 'resolved',
    updatedAt: Date.now() - 1000 * 60 * 300,
    owner: 'Compliance',
    messages: 6
  }
];

export const notifications = [
  {
    id: 'a1',
    type: 'alert',
    title: 'System upgrade scheduled',
    body: 'Matching engine patch window on Nov 24th, 02:00 UTC.',
    severity: 'info'
  },
  {
    id: 'a2',
    type: 'risk',
    title: 'BTC margin requirements raised',
    body: 'Initial margin increases to 12% amid volatility.',
    severity: 'warning'
  }
];

