import Link from 'next/link';

interface Props {
  callbackUrl?: string;
}

export default function LoginRequired({ callbackUrl = '/' }: Props) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-orange-50 px-4 pt-[70px]">
      <div className="w-full max-w-sm rounded-2xl border border-orange-100 bg-white p-8 text-center shadow-sm">
        <div className="mb-4 text-5xl">🔒</div>
        <h2 className="mb-2 text-lg font-bold text-gray-900">Login Required</h2>
        <p className="mb-6 text-sm text-gray-500">
          You must sign in before you can proceed.
        </p>
        <Link
          href={`/api/auth/signin?callbackUrl=${callbackUrl}`}
          className="block w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
