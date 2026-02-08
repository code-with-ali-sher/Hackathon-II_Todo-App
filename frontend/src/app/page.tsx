import { redirect } from 'next/navigation';

/**
 * Root page - redirects to login if not authenticated,
 * or to tasks dashboard if authenticated
 */
export default function HomePage() {
  // Check if user is logged in by checking for auth token in localStorage
  // Since this is a server component, we need to redirect to client side
  // to check localStorage. So we'll redirect to login by default.
  redirect('/login');
}