import { createClient } from "@supabase/supabase-js";

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
const supabaseUrl = rawUrl.startsWith("http")
  ? rawUrl
  : "https://pappwymeqddkulrsrlpm.supabase.co";

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
