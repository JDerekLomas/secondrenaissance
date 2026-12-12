'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { User, Session } from '@supabase/supabase-js';

// Translation accounts are closed: the site's data moved from Supabase to Source Library's
// own Postgres in December 2026, without Supabase Auth. Nobody is ever signed in.
export const SIGN_IN_CLOSED =
  'Accounts for the translation workspace are closed. The catalogue, blog and data pages stay open to everyone.';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const closed = async () => ({ error: new Error(SIGN_IN_CLOSED) });

const value: AuthContextType = {
  user: null,
  session: null,
  loading: false,
  signUp: closed,
  signIn: closed,
  signOut: async () => {},
};

const AuthContext = createContext<AuthContextType>(value);

export function AuthProvider({ children }: { children: ReactNode }) {
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
