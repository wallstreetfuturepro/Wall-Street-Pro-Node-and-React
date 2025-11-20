import { useQuery } from '@tanstack/react-query';
import api from '../lib/apiClient.js';

export const useFeatureFlags = () =>
  useQuery({
    queryKey: ['system', 'features'],
    queryFn: async () => {
      const { data } = await api.get('/system/features');
      return data.data ?? data;
    },
    placeholderData: []
  });

export const useAuditLog = () =>
  useQuery({
    queryKey: ['system', 'audit-log'],
    queryFn: async () => {
      const { data } = await api.get('/system/audit-log');
      return data.data ?? data;
    },
    placeholderData: []
  });

