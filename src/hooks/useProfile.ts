import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCurrentProfile, upsertProfile, updateRole } from '@/lib/api/profiles';

export function useProfile(userId: string) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => getCurrentProfile(userId),
    enabled: !!userId,
    staleTime: 10 * 60 * 1000, // 10 minutes - profiles don't change often
  });
}

export function useUpsertProfile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: upsertProfile,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['profile', variables.id] });
    },
  });
}

export function useUpdateRole() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: 'user' | 'retailer' }) =>
      updateRole(userId, role),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['profile', variables.userId] });
    },
  });
}

