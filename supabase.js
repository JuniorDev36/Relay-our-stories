
// supabase.js – fixed version (no redeclaration)
const SUPABASE_URL = 'https://hvisgjlmlmaoxuogntnv.supabase.co';   // ← your real URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2aXNnamxtbG1hb3h1b2dudG52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwODEwMjcsImV4cCI6MjA5MjY1NzAyN30.FFXDP68w9OXeGuSNFDX_0_7k9S-DjgX4_4u8mmw_DI0';                 // ← your real anon key

// The CDN already defines a global 'supabase' (non‑configurable).
// We must assign directly, not redeclare.
supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Quick test
console.log('Supabase client:', supabase);
console.log('Storage available:', !!supabase.storage);