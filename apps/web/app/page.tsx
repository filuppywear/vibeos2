import { redirect } from 'next/navigation';

// Root redirects to login (or shell if authenticated — handled in M2)
export default function RootPage() {
  redirect('/login');
}
