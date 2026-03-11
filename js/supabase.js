/* ============================================
   INVOXI — Supabase Client Init
   ============================================ */

const SUPABASE_URL = 'https://hfsqjcgbwjvdzigibrao.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhmc3FqY2did2p2ZHppZ2licmFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI3MTMsImV4cCI6MjA4ODc5ODcxM30.Q-Fhu7qRUgGSjt7nZcnu-3SBxkxjjYvmbj6oz2COhbQ';

// Use var so it's globally accessible across all script tags
// eslint-disable-next-line no-var
var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
