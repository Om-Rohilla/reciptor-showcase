import { supabase } from '../supabase';

export interface Warranty {
  id: string;
  user_id: string;
  receipt_id: string;
  product_name: string;
  claim_number?: string | null;
  status: 'active' | 'expiring' | 'expired' | 'claimed' | 'pending' | 'approved' | 'rejected';
  purchase_date: string;
  expiry_date: string;
  claim_date?: string | null;
  claim_amount?: number | null;
  claim_reason?: string | null;
  description?: string | null;
  supporting_documents?: string[] | null;
  retailer_response?: string | null;
  updates?: any | null;
  created_at: string;
  updated_at: string;
}

export async function listWarranties(userId: string): Promise<Warranty[]> {
  const { data, error } = await supabase
    .from('warranties')
    .select('*')
    .eq('user_id', userId)
    .order('expiry_date', { ascending: true });

  if (error) {
    console.error('Error fetching warranties:', error);
    return [];
  }

  return data || [];
}

export async function getExpiringWarranties(userId: string, daysAhead: number = 30): Promise<Warranty[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const futureDate = new Date(today);
  futureDate.setDate(today.getDate() + daysAhead);

  const { data, error } = await supabase
    .from('warranties')
    .select('*')
    .eq('user_id', userId)
    .gte('expiry_date', today.toISOString())
    .lte('expiry_date', futureDate.toISOString())
    .order('expiry_date', { ascending: true });

  if (error) {
    console.error('Error fetching expiring warranties:', error);
    return [];
  }

  return data || [];
}

export async function getWarranty(warrantyId: string, userId: string): Promise<Warranty | null> {
  const { data, error } = await supabase
    .from('warranties')
    .select('*')
    .eq('id', warrantyId)
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error fetching warranty:', error);
    return null;
  }

  return data;
}

export async function createWarranty(warranty: Omit<Warranty, 'id' | 'created_at' | 'updated_at'>): Promise<Warranty> {
  const { data, error } = await supabase
    .from('warranties')
    .insert(warranty as any)
    .select()
    .single();

  if (error) {
    console.error('Error creating warranty:', error);
    throw error;
  }

  return data;
}

export async function updateWarranty(
  warrantyId: string,
  userId: string,
  updates: Partial<Warranty>
): Promise<Warranty> {
  const { data, error } = await (supabase
    .from('warranties') as any)
    .update(updates)
    .eq('id', warrantyId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating warranty:', error);
    throw error;
  }

  return data;
}

export async function addWarrantyUpdate(
  warrantyId: string,
  userId: string,
  update: any
): Promise<Warranty> {
  // First get the current warranty
  const warranty = await getWarranty(warrantyId, userId);
  if (!warranty) {
    throw new Error('Warranty not found');
  }

  // Append new update to updates array
  const updates = Array.isArray(warranty.updates) ? [...warranty.updates, update] : [update];

  return updateWarranty(warrantyId, userId, { updates });
}

export async function deleteWarranty(warrantyId: string, userId: string): Promise<void> {
  const { error } = await supabase
    .from('warranties')
    .delete()
    .eq('id', warrantyId)
    .eq('user_id', userId);

  if (error) {
    console.error('Error deleting warranty:', error);
    throw error;
  }
}
