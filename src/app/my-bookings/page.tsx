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
    return <LoginRequired callbackUrl="/my-bookings" />;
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

  // console.log(session.user.role);

  return (
    <div className="min-h-screen bg-orange-50 px-4 pt-[70px] pb-16">
      <div className="mx-auto max-w-3xl">
        {/* User Profile Info */}
        <div className="pt-10 pb-2">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-2xl font-bold text-white shadow-lg shadow-orange-200">
              {session.user.name?.[0] || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-gray-900">
                  {session.user.name}
                </h1>
                {session.user.role === 'admin' && (
                  <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-orange-600 uppercase">
                    {session.user.role}
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-gray-500">
                {session.user.email}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-baseline justify-between border-b border-orange-100 pb-3">
            <div>
              <h2 className="text-xl font-bold text-gray-800">My Bookings</h2>
              <p className="text-xs text-gray-400">
                List of companies you have booked for Job Fair
              </p>
            </div>
          </div>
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
              href="/company"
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
            currentUserRole={session.user.role}
          />
        )}
      </div>
    </div>
  );
}
