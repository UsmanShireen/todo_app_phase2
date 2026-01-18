'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Simple client-side redirect based on localStorage
const HomePage = () => {
  const router = useRouter();
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    // Check for existing token in localStorage
    const token = localStorage.getItem('jwt_token');
    if (token) {
      // Verify token is not expired (simplified check)
      try {
        const tokenPayload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
        if (tokenPayload.exp > currentTime) {
          // Token is valid, redirect to dashboard
          router.push('/dashboard');
          return;
        }
      } catch (error) {
        console.error('Error decoding token', error);
      }
    }
    // If no valid token, redirect to login
    router.push('/login');
    setCheckedAuth(true);
  }, [router]);

  if (!checkedAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return null;
};

export default HomePage;