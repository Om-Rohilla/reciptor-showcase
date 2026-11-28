import { supabase } from '../supabase';

export interface Product {
  id: string;
  user_id: string;
  name: string;
  category: string;
  default_price: number;
  gst?: number | null;
  warranty_period: string;
  custom_warranty_months?: number | null;
  description?: string | null;
  is_frequently_used: boolean;
  sku?: string | null;
  barcode?: string | null;
  image_url?: string | null;
  created_at: string;
  updated_at: string;
}

export async function listProducts(userId: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', userId)
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

export async function getFrequentlyUsedProducts(userId: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', userId)
    .eq('is_frequently_used', true)
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching frequently used products:', error);
    return [];
  }

  return data || [];
}

export async function getProductsByCategory(userId: string, category: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', userId)
    .eq('category', category)
    .order('name', { ascending: true});

  if (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }

  return data || [];
}

export async function getProduct(productId: string, userId: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', productId)
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert(product as any)
    .select()
    .single();

  if (error) {
    console.error('Error creating product:', error);
    throw error;
  }

  return data;
}

export async function updateProduct(
  productId: string,
  userId: string,
  updates: Partial<Product>
): Promise<Product> {
  const { data, error } = await (supabase
    .from('products') as any)
    .update(updates)
    .eq('id', productId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating product:', error);
    throw error;
  }

  return data;
}

export async function toggleFrequentlyUsed(
  productId: string,
  userId: string,
  isFrequentlyUsed: boolean
): Promise<Product> {
  return updateProduct(productId, userId, { is_frequently_used: isFrequentlyUsed });
}

export async function deleteProduct(productId: string, userId: string): Promise<void> {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId)
    .eq('user_id', userId);

  if (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}
