import { supabase } from '../supabase';

export interface Receipt {
  id: string;
  user_id: string;
  receipt_number?: string | null;
  store_name: string;
  store_address?: string | null;
  store_phone?: string | null;
  total_amount: number;
  currency: string;
  purchase_date: string;
  category?: string | null;
  items: any;
  warranty_period?: string | null;
  custom_warranty_months?: number | null;
  return_policy?: string | null;
  receipt_image_url?: string | null;
  receipt_data?: any | null;
  tags?: string[] | null;
  notes?: string | null;
  claim_number?: string | null;
  created_at: string;
  updated_at: string;
}

export async function listReceipts(userId: string, limit?: number): Promise<Receipt[]> {
  let query = supabase
    .from('receipts')
    .select('*')
    .eq('user_id', userId)
    .order('purchase_date', { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching receipts:', error);
    return [];
  }

  return data || [];
}

export async function getReceipt(receiptId: string, userId: string): Promise<Receipt | null> {
  const { data, error } = await supabase
    .from('receipts')
    .select('*')
    .eq('id', receiptId)
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error fetching receipt:', error);
    return null;
  }

  return data;
}

export async function getReceiptsByDateRange(
  userId: string,
  startDate: string,
  endDate: string
): Promise<Receipt[]> {
  const { data, error } = await supabase
    .from('receipts')
    .select('*')
    .eq('user_id', userId)
    .gte('purchase_date', startDate)
    .lte('purchase_date', endDate)
    .order('purchase_date', { ascending: false });

  if (error) {
    console.error('Error fetching receipts by date range:', error);
    return [];
  }

  return data || [];
}

export async function createReceipt(receipt: Omit<Receipt, 'id' | 'created_at' | 'updated_at'>): Promise<Receipt> {
  const { data, error } = await supabase
    .from('receipts')
    .insert(receipt as any)
    .select()
    .single();

  if (error) {
    console.error('Error creating receipt:', error);
    throw error;
  }

  return data;
}

export async function updateReceipt(
  receiptId: string,
  userId: string,
  updates: Partial<Receipt>
): Promise<Receipt> {
  const { data, error } = await (supabase
    .from('receipts') as any)
    .update(updates)
    .eq('id', receiptId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating receipt:', error);
    throw error;
  }

  return data;
}

export async function deleteReceipt(receiptId: string, userId: string): Promise<void> {
  const { error } = await supabase
    .from('receipts')
    .delete()
    .eq('id', receiptId)
    .eq('user_id', userId);

  if (error) {
    console.error('Error deleting receipt:', error);
    throw error;
  }
}
