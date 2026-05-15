import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

let _supabase: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!_supabase) {
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY env vars');
    }
    _supabase = createClient(supabaseUrl, supabaseAnonKey);
  }
  return _supabase;
}

// Convenience alias for client-side use (safe because env vars are always available in browser)
export const supabase = typeof window !== 'undefined'
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as unknown as SupabaseClient);

export type UserRecord = {
  id: string;
  user_id: string;
  password: string;
  created_at: string;
};

export type PurchaseRecord = {
  id: string;
  user_id: string;
  product_id: string;
  product_name_en: string;
  product_name_ru: string;
  price: number;
  payment_method: string;
  transaction_id: string;
  screenshot_data: string;
  status: 'pending' | 'approved' | 'rejected';
  admin_note: string;
  product_delivery: string;
  created_at: string;
  reviewed_at: string | null;
};
