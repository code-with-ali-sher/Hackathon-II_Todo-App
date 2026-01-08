import type { Metadata } from 'next';
import '@/styles/globals.css';
import { AuthProvider } from '@/context/AuthContext';

// @specs/1-frontend-phase-ii/plan.md - Root layout enforces styles and context providers

export const metadata: Metadata = {
  title: 'Todo App',
  description: 'Phase II Todo Frontend - Task management with authentication',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
