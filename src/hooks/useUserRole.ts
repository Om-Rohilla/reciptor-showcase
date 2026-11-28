'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/useAuth';
import { useProfile, useUpdateRole } from '@/hooks/useProfile';

export type UserRole = 'user' | 'retailer';

export function useUserRole() {
  const { user } = useUser();
  const router = useRouter();
  const { data: profile, isLoading: profileLoading } = useProfile(user?.id || '');
  const updateRoleMutation = useUpdateRole();
  
  // Get current role from Supabase profile
  const currentRole = profile?.role as UserRole | undefined;
  const [role, setRole] = useState<UserRole>(currentRole || 'user');
  const [error, setError] = useState<string | null>(null);

  const changeRole = useCallback((newRole: UserRole) => {
    setRole(newRole);
  }, []);

  const saveRoleAndRedirect = useCallback(async () => {
    if (!user?.id) {
      setError('User not authenticated');
      return;
    }

    setError(null);

    try {
      // Update role in Supabase
      await updateRoleMutation.mutateAsync({
        userId: user.id,
        role: role,
      });

      // Redirect based on role
      const targetPath = role === 'user' ? '/user/dashboard' : '/retailer/dashboard';
      router.replace(targetPath);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update role');
    }
  }, [user, role, router, updateRoleMutation]);

  return {
    role: currentRole || role,
    isLoading: profileLoading || updateRoleMutation.isPending,
    error,
    changeRole,
    saveRoleAndRedirect,
    isSignedIn: !!user,
    user,
  };
} 