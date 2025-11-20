export const mockMarkets = [
  { symbol: 'BTCUSD', name: 'Bitcoin / USD', price: 67342.18, change24h: 1.82, volume24h: 324000000, status: 'open' },
  { symbol: 'ETHUSD', name: 'Ethereum / USD', price: 3512.42, change24h: -0.42, volume24h: 198000000, status: 'open' },
  { symbol: 'SOLUSD', name: 'Solana / USD', price: 188.27, change24h: 4.12, volume24h: 88000000, status: 'open' }
];

export const mockOrderBook = {
  bids: [
    { price: 67320, amount: 1.2 },
    { price: 67305, amount: 0.9 }
  ],
  asks: [
    { price: 67360, amount: 1.1 },
    { price: 67385, amount: 0.8 }
  ]
};

export const mockTrades = [
  { id: 't1', side: 'buy', price: 67355, amount: 0.4, timestamp: Date.now() - 1000 * 60 },
  { id: 't2', side: 'sell', price: 67310, amount: 1.1, timestamp: Date.now() - 1000 * 180 }
];

export const mockP2P = [
  { id: 'p1', asset: 'USDT', currency: 'USD', price: 1.01, limitMin: 500, limitMax: 25000, completion: 99 },
  { id: 'p2', asset: 'BTC', currency: 'USD', price: 67500, limitMin: 1000, limitMax: 100000, completion: 97 }
];

export const mockTickets = [
  { id: 's1', subject: 'Withdrawal delay on USD wire', priority: 'high', status: 'investigating', updatedAt: Date.now() }
];

