import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/apiClient.js';
import { mockTickets } from '../data/mockData.js';

export const useSupportTickets = () =>
  useQuery({
    queryKey: ['support', 'tickets'],
    queryFn: async () => {
      const { data } = await api.get('/support/tickets');
      return data.data ?? data;
    },
    placeholderData: mockTickets
  });

export const useNotifications = () =>
  useQuery({
    queryKey: ['support', 'notifications'],
    queryFn: async () => {
      const { data } = await api.get('/support/notifications');
      return data.data ?? data;
    },
    placeholderData: []
  });

export const useCreateTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => api.post('/support/tickets', payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['support', 'tickets'] })
  });
};

