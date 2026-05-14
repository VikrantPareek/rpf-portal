import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect('/login');
  redirect(session.role === 'admin' ? '/dashboard/customers' : '/dashboard/rfp');
}