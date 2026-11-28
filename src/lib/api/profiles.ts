import { supabase } from '../supabase';

export interface Profile {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'retailer';
  phone?: string | null;
  business_name?: string | null;
  business_email?: string | null;
  business_phone?: string | null;
  created_at: string;
  updated_at: string;
}

export async function getCurrentProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data;
}

export async function upsertProfile(profile: Partial<Profile> & { id: string }): Promise<Profile | null> {
  const { data, error } = await (supabase
    .from('profiles') as any)
    .upsert(profile)
    .select()
    .single();

  if (error) {
    console.error('Error upserting profile:', error);
    throw error;
  }

  return data;
}

export async function updateRole(userId: string, role: 'user' | 'retailer'): Promise<void> {
  const { error } = await (supabase
    .from('profiles') as any)
    .update({ role })
    .eq('id', userId);

  if (error) {
    console.error('Error updating role:', error);
    throw error;
  }
}
