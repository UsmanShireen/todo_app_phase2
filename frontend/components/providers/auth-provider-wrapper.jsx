'use client';

import { AuthProvider } from '@/components/auth/auth-context';

export default function AuthProviderWrapper({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}