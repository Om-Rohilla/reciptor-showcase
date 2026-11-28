import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  listProducts, 
  getFrequentlyUsedProducts,
  getProduct, 
  createProduct, 
  updateProduct,
  toggleFrequentlyUsed,
  deleteProduct 
} from '@/lib/api/products';

export function useProducts(userId: string) {
  return useQuery({
    queryKey: ['products', userId],
    queryFn: () => listProducts(userId),
    enabled: !!userId,
  });
}

export function useFrequentlyUsedProducts(userId: string) {
  return useQuery({
    queryKey: ['products', 'frequently-used', userId],
    queryFn: () => getFrequentlyUsedProducts(userId),
    enabled: !!userId,
  });
}

export function useProduct(productId: string, userId: string) {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProduct(productId, userId),
    enabled: !!productId && !!userId,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId, updates }: { id: string; userId: string; updates: any }) =>
      updateProduct(id, userId, updates),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useToggleFrequentlyUsed() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId, isFrequentlyUsed }: { id: string; userId: string; isFrequentlyUsed: boolean }) =>
      toggleFrequentlyUsed(id, userId, isFrequentlyUsed),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', 'frequently-used'] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) =>
      deleteProduct(id, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

