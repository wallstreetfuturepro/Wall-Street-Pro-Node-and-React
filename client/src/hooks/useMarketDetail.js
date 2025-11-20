import { useQuery } from '@tanstack/react-query';
import api from '../lib/apiClient.js';

export const useMarketDetail = (symbol) =>
  useQuery({
    queryKey: ['market', symbol],
    enabled: Boolean(symbol),
    queryFn: async () => {
      const { data } = await api.get(`/markets/${symbol}`);
      return data.data ?? data;
    }
  });

