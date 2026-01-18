'use client';

import React from 'react';
import { useAuth } from '@/components/auth/auth-context';
import Button from '@/components/ui/button';

const LogoutButton = ({ className = '' }) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <Button
      variant="ghost"
      onClick={handleLogout}
      className={`text-gray-700 hover:text-gray-900 ${className}`}
    >
      Logout
    </Button>
  );
};

export default LogoutButton;