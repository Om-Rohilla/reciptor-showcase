import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  listWarranties, 
  getExpiringWarranties,
  getWarranty, 
  createWarranty, 
  updateWarranty,
  deleteWarranty 
} from '@/lib/api/warranties';

export function useWarranties(userId: string) {
  return useQuery({
    queryKey: ['warranties', userId],
    queryFn: () => listWarranties(userId),
    enabled: !!userId,
  });
}

export function useExpiringWarranties(userId: string) {
  return useQuery({
    queryKey: ['warranties', 'expiring', userId],
    queryFn: () => getExpiringWarranties(userId),
    enabled: !!userId,
  });
}

export function useWarranty(warrantyId: string, userId: string) {
  return useQuery({
    queryKey: ['warranty', warrantyId],
    queryFn: () => getWarranty(warrantyId, userId),
    enabled: !!warrantyId && !!userId,
  });
}

export function useCreateWarranty() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createWarranty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warranties'] });
      queryClient.invalidateQueries({ queryKey: ['warranties', 'expiring'] });
    },
  });
}

export function useUpdateWarranty() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId, updates }: { id: string; userId: string; updates: any }) =>
      updateWarranty(id, userId, updates),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['warranty', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['warranties'] });
      queryClient.invalidateQueries({ queryKey: ['warranties', 'expiring'] });
    },
  });
}

export function useDeleteWarranty() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) =>
      deleteWarranty(id, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warranties'] });
      queryClient.invalidateQueries({ queryKey: ['warranties', 'expiring'] });
    },
  });
}


