'use client';

import { AuthProvider } from '@/components/auth/auth-context';

export default function ClientProviders({ children }) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
}