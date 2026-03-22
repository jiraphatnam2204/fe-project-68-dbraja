import Link from 'next/link';

export default function Banner() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-orange-100 !px-4 !py-20 text-center">
        <div className="!mx-auto !mt-10 max-w-4xl">
          <h1 className="!mb-6 text-5xl font-extrabold tracking-tight text-gray-900">
            Unlock Opportunities with Leading Companies{' '}
            <br className="hidden md:block" /> at
            <span className="text-orange-600"> Online Job Fair</span>
          </h1>
          <p className="!mb-10 text-xl text-gray-600">
            Live video interviews directly with HR. Convenient, fast, no travel
            required.
          </p>
          <div className="flex justify-center !gap-4">
            <Link href="/company">
              <button className="rounded-full bg-orange-600 !px-8 !py-3 font-semibold text-white shadow-lg transition hover:bg-orange-700">
                View Participating Companies
              </button>
            </Link>
            <Link href="/my-bookings">
              <button className="rounded-full border border-orange-600 bg-white !px-8 !py-3 font-semibold text-orange-600 shadow-sm transition hover:bg-orange-50">
                Book an Interview
              </button>
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 !px-4 !py-20">
        <div className="!mx-auto max-w-6xl text-center">
          <h2 className="!mb-12 text-3xl font-bold text-gray-900">
            Join in 3 easy steps
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-gray-100 bg-white !p-8 shadow-sm">
              <div className="!mx-auto !mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-600">
                1
              </div>
              <h3 className="!mb-2 text-xl font-semibold">Register</h3>
              <p className="text-gray-600">
                Create an account and complete your profile.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white !p-8 shadow-sm">
              <div className="!mx-auto !mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-600">
                2
              </div>
              <h3 className="!mb-2 text-xl font-semibold">Find Companies</h3>
              <p className="text-gray-600">
                Browse the list of companies and positions that match your
                career path.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white !p-8 shadow-sm">
              <div className="!mx-auto !mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-600">
                3
              </div>
              <h3 className="!mb-2 text-xl font-semibold">Book Interview</h3>
              <p className="text-gray-600">
                Choose a convenient time slot and wait for your online
                interview.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
