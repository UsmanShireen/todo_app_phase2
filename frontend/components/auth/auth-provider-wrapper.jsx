'use client';

import { AuthProvider } from './auth-context';

export default function AuthProviderWrapper({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}