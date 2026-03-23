import TopMenuItem from './TopMenuItem';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';
import Link from 'next/link';
import { APP_CONFIG } from '@/config/constants';

export default async function TopMenu() {
  const session = await getServerSession(authOptions);

  return (
    <div className="fixed top-0 right-0 left-0 z-30 flex h-[50px] flex-row items-center justify-between border-t border-b border-gray-200 bg-white px-4 text-black">
      <Link href="/" className="no-underline">
        <div className="!mx-5 text-xl font-bold text-orange-600">
          {APP_CONFIG.NAME}
          <span className="text-gray-800">{APP_CONFIG.YEAR}</span>
        </div>
      </Link>

      <div className="!mx-5 flex h-full items-center !gap-4">
        <TopMenuItem title="Companies" pageRef="/company" />
        <TopMenuItem title="My Bookings" pageRef="/my-bookings" />
        {session?.user.role === 'admin' && (
          <TopMenuItem title="Stats" pageRef="/admin/stats" />
        )}
        {session ? (
          <>
            <Link
              href="/api/auth/signout?callbackUrl=/"
              className="no-underline"
            >
              <div className="rounded-full bg-gray-100 !px-4 !py-2 text-sm font-medium text-gray-700 transition-all hover:bg-red-50 hover:text-red-600">
                Sign-Out of {session.user?.name}
              </div>
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/api/auth/signin?callbackUrl=/"
              className="no-underline"
            >
              <div className="rounded-full bg-orange-50 !px-5 !py-2 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-100">
                Sign-In
              </div>
            </Link>

            <Link href="/register" className="no-underline">
              <div className="rounded-full bg-orange-600 !px-5 !py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-700 hover:shadow-md">
                Register
              </div>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
