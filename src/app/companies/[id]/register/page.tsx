'use client';
import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import createRegistration from '@/libs/createRegistration';
import LoginRequired from '@/components/LoginRequired';
import { APP_CONFIG } from '@/config/constants';

interface Props {
  params: Promise<{ id: string }>;
}

export default function RegisterCompanyPage({ params }: Props) {
  const { id } = use(params);
  const { data: session, status } = useSession();
  const router = useRouter();

  const [bookingDate, setBookingDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const minDate = APP_CONFIG.BOOKING.MIN_DATE;
  const maxDate = APP_CONFIG.BOOKING.MAX_DATE;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!bookingDate) {
      setError('Please select an appointment date');
      return;
    }

    if (status !== 'authenticated' || !session.user.token) {
      setError('Please sign in before applying');
      return;
    }

    setLoading(true);
    try {
      const token = session.user.token;
      await createRegistration(token, id, bookingDate);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50 pt-[70px]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <LoginRequired callbackUrl={`/companies/${id}/register`} />;
  }

  return (
    <div className="min-h-screen bg-orange-50 px-4 pt-[70px] pb-16">
      <div className="mx-auto max-w-md">
        {/* Back */}
        <div className="mb-6 pt-8">
          <Link
            href={`/companies/${id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-orange-600 transition-colors hover:text-orange-700"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Company Info
          </Link>
        </div>

        {/* Success Modal */}
        {success && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg
                  className="h-8 w-8 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">Success!</h3>
              <p className="mb-6 text-sm text-gray-500">
                You have registered successfully. You can view your bookings in
                "My Bookings" page.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => router.push('/myregistrations')}
                  className="w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                >
                  View My Bookings
                </button>
                <button
                  onClick={() => router.push('/companies')}
                  className="w-full rounded-xl border border-orange-300 py-3 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
                >
                  Back to Companies
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-orange-400 to-orange-500 px-6 py-5">
            <p className="mb-1 text-xs font-semibold tracking-widest text-orange-100 uppercase">
              Registration
            </p>
            <h1 className="text-xl font-bold text-white">Join Job Fair</h1>
          </div>

          <div className="p-6">
            <div className="mb-6 flex items-center gap-3 rounded-xl bg-orange-50 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-200 text-sm font-bold text-orange-700">
                {session?.user?.name?.charAt(0) ?? 'U'}
              </div>
              <div>
                <p className="text-xs font-medium text-gray-400">Applicant</p>
                <p className="text-sm font-semibold text-gray-800">
                  {session?.user?.name}
                </p>
                <p className="text-xs text-gray-500">{session?.user?.email}</p>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Appointment Date
                </label>
                <input
                  type="date"
                  min={minDate}
                  max={maxDate}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-800 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-300 focus:outline-none"
                />
                <p className="mt-1.5 text-xs text-gray-400">
                  * Select the date you wish to meet with the company
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  'Confirm Registration'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
