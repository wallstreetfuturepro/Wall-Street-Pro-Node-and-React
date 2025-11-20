import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/apiClient.js';
import { mockP2P } from '../data/mockData.js';

export const useP2PListings = () =>
  useQuery({
    queryKey: ['p2p'],
    queryFn: async () => {
      const { data } = await api.get('/p2p');
      return data.data ?? data;
    },
    placeholderData: mockP2P
  });

export const useCreateListing = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => api.post('/p2p', payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['p2p'] })
  });
};

