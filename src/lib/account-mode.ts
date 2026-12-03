export function accountsAvailable() {
  return process.env.RECIPTOR_ENABLE_ACCOUNTS === 'true'
    && Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
