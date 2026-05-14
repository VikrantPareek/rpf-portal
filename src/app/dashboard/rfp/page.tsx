import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import RFPClient from '@/components/RFPClient';

export default async function RFPPage() {
  const session = await getSession();
  if (!session) redirect('/login');
  return <RFPClient role={session.role} />;
}