import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

// Server-side client with service role key (bypasses RLS)
// Use this in API routes for worker operations
export function createServerClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set');
  }
  return createClient(supabaseUrl, serviceRoleKey);
}

// Get user from auth header in API routes
// Translation accounts are closed (the data left Supabase Auth in Dec 2026), so no request
// carries a signed-in user.
export async function getUserFromRequest(_request: Request): Promise<{ id: string; email?: string } | null> {
  return null;
}
