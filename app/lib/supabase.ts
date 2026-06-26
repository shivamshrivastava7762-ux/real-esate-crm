import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://nlzcpflysyfsxsxjqwqz.supabase.co";

const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5semNwZmx5c3lmc3hzeGpxd3F6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxOTg1MTcsImV4cCI6MjA5Nzc3NDUxN30.NBjkeaZlC-ssp-PylBRuS0LJszWEKEe1Dp8U9HzgKW0";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);