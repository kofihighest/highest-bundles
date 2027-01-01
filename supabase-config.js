// Supabase project connection. The publishable key is intended for browser use.
// Keep database access protected with Row Level Security (RLS).
const SUPABASE_URL = "https://mvirjaqdicplgvklvaex.supabase.co";
const SUPABASE_KEY = "sb_publishable_YP4b0mwHpd75BGbbDREqUg_33G-b8Z-";

if (window.supabase && !window.supabaseClient) {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}
