export const p2pListings = [
  {
    id: 'p1',
    asset: 'USDT',
    currency: 'USD',
    price: 1.01,
    limitMin: 500,
    limitMax: 25000,
    paymentMethods: ['Wire', 'ACH'],
    completion: 99,
    trades: 1840,
    verified: true,
    trader: 'Prime OTC Desk'
  },
  {
    id: 'p2',
    asset: 'BTC',
    currency: 'USD',
    price: 67500,
    limitMin: 1000,
    limitMax: 100000,
    paymentMethods: ['Wire'],
    completion: 97,
    trades: 740,
    verified: true,
    trader: 'Institutional Connect'
  },
  {
    id: 'p3',
    asset: 'ETH',
    currency: 'EUR',
    price: 3220,
    limitMin: 200,
    limitMax: 50000,
    paymentMethods: ['SEPA', 'Revolut'],
    completion: 93,
    trades: 520,
    verified: false,
    trader: 'EuroChain Hub'
  }
];

