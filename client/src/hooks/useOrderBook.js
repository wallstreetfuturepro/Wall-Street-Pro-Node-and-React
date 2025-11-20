import { useQuery } from '@tanstack/react-query';
import api from '../lib/apiClient.js';
import { mockOrderBook, mockTrades } from '../data/mockData.js';

export const useOrderBook = (symbol) =>
  useQuery({
    queryKey: ['orderbook', symbol],
    enabled: Boolean(symbol),
    queryFn: async () => {
      const { data } = await api.get(`/markets/${symbol}/orderbook`);
      return data.data ?? data;
    },
    placeholderData: mockOrderBook,
    staleTime: 1000 * 15
  });

export const useTrades = (symbol) =>
  useQuery({
    queryKey: ['trades', symbol],
    enabled: Boolean(symbol),
    queryFn: async () => {
      const { data } = await api.get(`/markets/${symbol}/trades`);
      return data.data ?? data;
    },
    placeholderData: mockTrades,
    staleTime: 1000 * 10
  });

