import { useQuery } from '@tanstack/react-query';
import api from '../lib/apiClient.js';
import { mockMarkets } from '../data/mockData.js';

export const useMarkets = (params = {}) =>
  useQuery({
    queryKey: ['markets', params],
    queryFn: async () => {
      const { data } = await api.get('/markets', { params });
      return data.data ?? data;
    },
    placeholderData: mockMarkets,
    staleTime: 1000 * 30
  });

