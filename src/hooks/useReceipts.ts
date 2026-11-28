import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  listReceipts, 
  getReceipt, 
  createReceipt, 
  updateReceipt, 
  deleteReceipt 
} from '@/lib/api/receipts';

export function useReceipts(userId: string, limit?: number) {
  return useQuery({
    queryKey: ['receipts', userId, limit],
    queryFn: () => listReceipts(userId, limit),
    enabled: !!userId,
  });
}

export function useReceipt(receiptId: string, userId: string) {
  return useQuery({
    queryKey: ['receipt', receiptId],
    queryFn: () => getReceipt(receiptId, userId),
    enabled: !!receiptId && !!userId,
  });
}

export function useCreateReceipt() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createReceipt,
    onSuccess: () => {
      // Invalidate and refetch receipts
      queryClient.invalidateQueries({ queryKey: ['receipts'] });
    },
  });
}

export function useUpdateReceipt() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId, updates }: { id: string; userId: string; updates: any }) =>
      updateReceipt(id, userId, updates),
    onSuccess: (_, variables) => {
      // Invalidate specific receipt and receipts list
      queryClient.invalidateQueries({ queryKey: ['receipt', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['receipts'] });
    },
  });
}

export function useDeleteReceipt() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) =>
      deleteReceipt(id, userId),
    onSuccess: () => {
      // Invalidate receipts list
      queryClient.invalidateQueries({ queryKey: ['receipts'] });
    },
  });
}

