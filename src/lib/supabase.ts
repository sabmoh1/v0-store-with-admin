import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
