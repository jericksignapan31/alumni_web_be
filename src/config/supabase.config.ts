import * as dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

// Explicitly load .env.local (common for Nest projects). Fallback to default .env
dotenv.config({ path: '.env.local' });
dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
// Use service role key when available to bypass RLS for server-side uploads
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing Supabase environment variables (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY)',
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
