export const markets = [
  {
    symbol: 'BTCUSD',
    name: 'Bitcoin / USD',
    price: 67342.18,
    change24h: 1.82,
    volume24h: 324_000_000,
    liquidityScore: 98,
    status: 'open',
    marketCap: 1_320_000_000_000,
    high24h: 68200,
    low24h: 65120,
    sector: 'Crypto Majors',
    tags: ['Top Performer', 'Institutional'],
    risk: 'medium'
  },
  {
    symbol: 'ETHUSD',
    name: 'Ethereum / USD',
    price: 3512.42,
    change24h: -0.42,
    volume24h: 198_000_000,
    liquidityScore: 94,
    status: 'open',
    marketCap: 420_000_000_000,
    high24h: 3605,
    low24h: 3440,
    sector: 'Smart Contracts',
    tags: ['DeFi', 'Layer 1'],
    risk: 'medium'
  },
  {
    symbol: 'SOLUSD',
    name: 'Solana / USD',
    price: 188.27,
    change24h: 4.12,
    volume24h: 88_000_000,
    liquidityScore: 87,
    status: 'open',
    marketCap: 82_000_000_000,
    high24h: 191.5,
    low24h: 173.2,
    sector: 'High Throughput',
    tags: ['Top Performer', 'NFT'],
    risk: 'high'
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 227.76,
    change24h: 0.62,
    volume24h: 59_000_000,
    liquidityScore: 99,
    status: 'open',
    marketCap: 3_460_000_000_000,
    high24h: 229.1,
    low24h: 223.5,
    sector: 'Equities',
    tags: ['Blue Chip'],
    risk: 'low'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 131.42,
    change24h: -1.13,
    volume24h: 42_000_000,
    liquidityScore: 97,
    status: 'open',
    marketCap: 3_240_000_000_000,
    high24h: 135.2,
    low24h: 128.9,
    sector: 'Equities',
    tags: ['AI', 'Top Performer'],
    risk: 'medium'
  },
  {
    symbol: 'XAUUSD',
    name: 'Gold Spot / USD',
    price: 2420.13,
    change24h: 0.14,
    volume24h: 18_000_000,
    liquidityScore: 85,
    status: 'open',
    marketCap: 13_000_000_000_000,
    high24h: 2438,
    low24h: 2392,
    sector: 'Commodities',
    tags: ['Safe Haven'],
    risk: 'low'
  }
];

export const orderBooks = {
  BTCUSD: {
    bids: [
      { price: 67320, amount: 1.2 },
      { price: 67305, amount: 0.9 },
      { price: 67280, amount: 1.6 }
    ],
    asks: [
      { price: 67360, amount: 1.1 },
      { price: 67385, amount: 0.8 },
      { price: 67420, amount: 2.0 }
    ]
  },
  ETHUSD: {
    bids: [
      { price: 3510, amount: 120 },
      { price: 3505, amount: 160 },
      { price: 3501, amount: 210 }
    ],
    asks: [
      { price: 3515, amount: 115 },
      { price: 3519, amount: 140 },
      { price: 3525, amount: 170 }
    ]
  },
  SOLUSD: {
    bids: [
      { price: 187.9, amount: 600 },
      { price: 187.2, amount: 540 },
      { price: 186.8, amount: 420 }
    ],
    asks: [
      { price: 188.4, amount: 500 },
      { price: 188.9, amount: 610 },
      { price: 189.2, amount: 450 }
    ]
  }
};

export const recentTrades = {
  BTCUSD: [
    { id: 't1', side: 'buy', price: 67355, amount: 0.4, timestamp: Date.now() - 1000 * 60 },
    { id: 't2', side: 'sell', price: 67310, amount: 1.1, timestamp: Date.now() - 1000 * 180 },
    { id: 't3', side: 'buy', price: 67370, amount: 0.8, timestamp: Date.now() - 1000 * 420 }
  ],
  ETHUSD: [
    { id: 't4', side: 'buy', price: 3518, amount: 58, timestamp: Date.now() - 1000 * 90 },
    { id: 't5', side: 'sell', price: 3508, amount: 34, timestamp: Date.now() - 1000 * 270 }
  ],
  SOLUSD: [
    { id: 't6', side: 'buy', price: 188.6, amount: 320, timestamp: Date.now() - 1000 * 30 },
    { id: 't7', side: 'sell', price: 187.4, amount: 280, timestamp: Date.now() - 1000 * 140 }
  ]
};

export const marketNews = [
  {
    id: 'n1',
    title: 'Bitcoin holds gains as ETF inflows accelerate',
    sentiment: 'positive',
    timestamp: Date.now() - 1000 * 60 * 40,
    source: 'Desk Research'
  },
  {
    id: 'n2',
    title: 'Ethereum Dencun upgrade boosts L2 settlement',
    sentiment: 'positive',
    timestamp: Date.now() - 1000 * 60 * 70,
    source: 'Chain Analytics'
  },
  {
    id: 'n3',
    title: 'FED minutes hint at rate cut path for Q1 2026',
    sentiment: 'neutral',
    timestamp: Date.now() - 1000 * 60 * 180,
    source: 'MacroBrief'
  },
  {
    id: 'n4',
    title: 'Solana ecosystem TVL crosses $15B',
    sentiment: 'positive',
    timestamp: Date.now() - 1000 * 60 * 15,
    source: 'Chainwatch'
  }
];

export const systemMetrics = {
  totalMarkets: markets.length,
  avgLiquidity: markets.reduce((acc, m) => acc + m.liquidityScore, 0) / markets.length,
  totalVolume24h: markets.reduce((acc, m) => acc + m.volume24h, 0),
  sectors: [...new Set(markets.map((m) => m.sector))]
};

