import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import CustomersClient from '@/components/CustomersClient';

export default async function CustomersPage() {
  const session = await getSession();
  if (!session) redirect('/login');
  return <CustomersClient role={session.role} />;
}