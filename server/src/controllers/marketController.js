import {
  getMarkets,
  getMarketBySymbol,
  getOrderBook,
  getTrades,
  getInsights,
  getNews
} from '../services/marketService.js';
import { sendSuccess, sendNotFound } from '../utils/httpResponses.js';

export const listMarkets = (req, res) => {
  const data = getMarkets(req.query);
  return sendSuccess(res, data);
};

export const showMarket = (req, res) => {
  const market = getMarketBySymbol(req.params.symbol);
  if (!market) {
    return sendNotFound(res, 'Market not found');
  }
  return sendSuccess(res, market);
};

export const marketOrderBook = (req, res) => {
  const data = getOrderBook(req.params.symbol);
  return sendSuccess(res, data);
};

export const marketTrades = (req, res) => {
  const data = getTrades(req.params.symbol);
  return sendSuccess(res, data);
};

export const marketInsights = (_req, res) => sendSuccess(res, getInsights());

export const marketNews = (_req, res) => sendSuccess(res, getNews());

