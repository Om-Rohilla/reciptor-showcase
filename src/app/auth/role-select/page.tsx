'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { AnimatedAuthLayout } from '@/components/auth/AnimatedAuthLayout';
import { RoleSelector } from '@/components/auth/RoleSelector';

export default function RoleSelectPage() {
  const { user } = useUser();
  const { data: profile, isLoading: profileLoading } = useProfile(user?.id || '');
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace('/auth/login');
      return;
    }
    
    // If user already has a role, redirect to appropriate dashboard
    if (profile?.role) {
      const role = profile.role as string;
      if (role === 'user') {
        router.replace('/user/dashboard');
      } else if (role === 'retailer') {
        router.replace('/retailer/dashboard');
      }
    }
  }, [user, profile, router]);

  if (!user || profileLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF3B30]"></div>
      </div>
    );
  }

  return (
    <AnimatedAuthLayout 
      title="Complete Your Setup" 
      subtitle="Tell us how you'll be using Reciptor"
    >
      <RoleSelector />
    </AnimatedAuthLayout>
  );
} 