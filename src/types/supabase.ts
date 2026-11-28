export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          name: string
          role: 'user' | 'retailer'
          phone: string | null
          business_name: string | null
          business_email: string | null
          business_phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          name: string
          role: 'user' | 'retailer'
          phone?: string | null
          business_name?: string | null
          business_email?: string | null
          business_phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: 'user' | 'retailer'
          phone?: string | null
          business_name?: string | null
          business_email?: string | null
          business_phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      receipts: {
        Row: {
          id: string
          user_id: string
          receipt_number: string | null
          store_name: string
          store_address: string | null
          store_phone: string | null
          total_amount: number
          currency: string
          purchase_date: string
          category: string | null
          items: Json
          warranty_period: string | null
          custom_warranty_months: number | null
          return_policy: string | null
          receipt_image_url: string | null
          receipt_data: Json | null
          tags: string[] | null
          notes: string | null
          claim_number: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          receipt_number?: string | null
          store_name: string
          store_address?: string | null
          store_phone?: string | null
          total_amount: number
          currency: string
          purchase_date: string
          category?: string | null
          items: Json
          warranty_period?: string | null
          custom_warranty_months?: number | null
          return_policy?: string | null
          receipt_image_url?: string | null
          receipt_data?: Json | null
          tags?: string[] | null
          notes?: string | null
          claim_number?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          receipt_number?: string | null
          store_name?: string
          store_address?: string | null
          store_phone?: string | null
          total_amount?: number
          currency?: string
          purchase_date?: string
          category?: string | null
          items?: Json
          warranty_period?: string | null
          custom_warranty_months?: number | null
          return_policy?: string | null
          receipt_image_url?: string | null
          receipt_data?: Json | null
          tags?: string[] | null
          notes?: string | null
          claim_number?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      warranties: {
        Row: {
          id: string
          user_id: string
          receipt_id: string
          product_name: string
          claim_number: string | null
          status: 'active' | 'expiring' | 'expired' | 'claimed' | 'pending' | 'approved' | 'rejected'
          purchase_date: string
          expiry_date: string
          claim_date: string | null
          claim_amount: number | null
          claim_reason: string | null
          description: string | null
          supporting_documents: string[] | null
          retailer_response: string | null
          updates: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          receipt_id: string
          product_name: string
          claim_number?: string | null
          status: 'active' | 'expiring' | 'expired' | 'claimed' | 'pending' | 'approved' | 'rejected'
          purchase_date: string
          expiry_date: string
          claim_date?: string | null
          claim_amount?: number | null
          claim_reason?: string | null
          description?: string | null
          supporting_documents?: string[] | null
          retailer_response?: string | null
          updates?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          receipt_id?: string
          product_name?: string
          claim_number?: string | null
          status?: 'active' | 'expiring' | 'expired' | 'claimed' | 'pending' | 'approved' | 'rejected'
          purchase_date?: string
          expiry_date?: string
          claim_date?: string | null
          claim_amount?: number | null
          claim_reason?: string | null
          description?: string | null
          supporting_documents?: string[] | null
          retailer_response?: string | null
          updates?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          user_id: string
          name: string
          category: string
          default_price: number
          gst: number | null
          warranty_period: string
          custom_warranty_months: number | null
          description: string | null
          is_frequently_used: boolean
          sku: string | null
          barcode: string | null
          image_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          category: string
          default_price: number
          gst?: number | null
          warranty_period: string
          custom_warranty_months?: number | null
          description?: string | null
          is_frequently_used?: boolean
          sku?: string | null
          barcode?: string | null
          image_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          category?: string
          default_price?: number
          gst?: number | null
          warranty_period?: string
          custom_warranty_months?: number | null
          description?: string | null
          is_frequently_used?: boolean
          sku?: string | null
          barcode?: string | null
          image_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

