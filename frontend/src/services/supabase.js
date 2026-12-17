import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

console.log("Supabase URL:", supabaseUrl);
console.log("Supabase Key Loaded:", Boolean(supabaseKey));

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase environment variables. Check frontend/.env"
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);