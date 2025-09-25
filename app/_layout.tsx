import React from 'react';
import RootLayout from './RootLayout';
import { AuthProvider } from '@/context/AuthContext';

export default function AppRoot() {
  return (
    <AuthProvider>
      <RootLayout />
    </AuthProvider>
  );
}