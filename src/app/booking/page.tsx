import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';
import getMyRegistrations from '@/libs/getMyRegistrations';
import Link from 'next/link';
import MyRegistrationsClient from '@/components/MyRegistrationsClient';
import LoginRequired from '@/components/LoginRequired';
import { Registration } from '@/types/common';

export default async function MyRegistrationsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <LoginRequired callbackUrl="/myregistrations" />;
  }

  let registrations: Registration[] = [];
  let error = '';

  try {
    const token = session.user.token;
    const data = await getMyRegistrations(token);
    registrations = data.data ?? data.registrations ?? data ?? [];
  } catch (e) {
    error = 'Failed to load registration data';
  }

  return (
    <div className="min-h-screen bg-orange-50 px-4 pt-[70px] pb-16">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="py-10">
          <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-semibold tracking-widest text-orange-600 uppercase">
            My Account
          </span>
          <h1 className="mb-1 text-3xl font-extrabold text-gray-900">
            My Bookings
          </h1>
          <p className="text-sm text-gray-400">
            List of companies you have booked for Job Fair
          </p>
          <div className="mt-4 h-1 w-12 rounded-full bg-orange-400" />
        </div>

        {/* Error */}
        {error && (
          <div className="py-16 text-center">
            <div className="mb-4 text-5xl">⚠️</div>
            <p className="font-medium text-red-500">{error}</p>
          </div>
        )}

        {/* Empty */}
        {!error && registrations.length === 0 && (
          <div className="rounded-2xl border border-orange-100 bg-white py-16 text-center shadow-sm">
            <div className="mb-4 text-5xl">📋</div>
            <p className="mb-2 font-semibold text-gray-800">No bookings yet</p>
            <p className="mb-6 text-sm text-gray-400">
              You haven't booked any companies yet.
            </p>
            <Link
              href="/companies"
              className="inline-block rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              View Participating Companies →
            </Link>
          </div>
        )}

        {/* List */}
        {!error && registrations.length > 0 && (
          <MyRegistrationsClient
            registrations={registrations}
            token={session.user.token}
            userName={session.user.name ?? 'User'}
          />
        )}
      </div>
    </div>
  );
}
