import { markets, orderBooks, recentTrades, marketNews, systemMetrics } from '../data/marketData.js';

const normalizeSymbol = (symbol = '') => symbol.toUpperCase();

export const getMarkets = (filters = {}) => {
  const { search = '', sector, status } = filters;
  return markets.filter((market) => {
    const matchesSearch =
      !search ||
      market.symbol.toLowerCase().includes(search.toLowerCase()) ||
      market.name.toLowerCase().includes(search.toLowerCase());
    const matchesSector = !sector || market.sector === sector;
    const matchesStatus = !status || market.status === status;
    return matchesSearch && matchesSector && matchesStatus;
  });
};

export const getMarketBySymbol = (symbol) => markets.find((m) => m.symbol === normalizeSymbol(symbol));

export const getOrderBook = (symbol) => orderBooks[normalizeSymbol(symbol)] ?? { bids: [], asks: [] };

export const getTrades = (symbol) => recentTrades[normalizeSymbol(symbol)] ?? [];

export const getInsights = () => {
  const sortedByChange = [...markets].sort((a, b) => b.change24h - a.change24h);
  return {
    metrics: systemMetrics,
    topMovers: sortedByChange.slice(0, 3),
    laggards: sortedByChange.slice(-3),
    trending: markets.filter((m) => m.tags.includes('Top Performer'))
  };
};

export const getNews = () => marketNews;

