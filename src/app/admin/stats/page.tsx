import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';
import getRegistrationStats from '@/libs/getRegistrationStats';
import { redirect } from 'next/navigation';
import { RegistrationStats } from '@/types/common';
import { stat } from 'fs';

export default async function AdminStatsPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'admin') {
    redirect('/');
  }

  let statsData: RegistrationStats | null = null;
  let error = '';

  try {
    const token = session.user.token;
    statsData = await getRegistrationStats(token);
    console.log('Registration Stats:', statsData);
  } catch (e) {
    error = 'Failed to load registration statistics';
    console.error(e);
  }

  return (
    <div className="min-h-screen bg-orange-50 px-4 pt-[70px] pb-16">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="py-10">
          <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-semibold tracking-widest text-orange-600 uppercase">
            Admin Only
          </span>
          <h1 className="mb-1 text-3xl font-extrabold text-gray-900">
            Registration Statistics
          </h1>
          <p className="text-sm text-gray-400">
            Insights and summary for all Job Fair bookings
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

        {/* Stats Content */}
        {!error && statsData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Total Count Card */}
            <div className="rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Total Bookings</p>
              <p className="mt-2 text-4xl font-black text-orange-600">{statsData.totalRegistrations ?? 0}</p>
            </div>

            {/* Detailed Stats Table */}
            <div className="col-span-1 md:col-span-2 lg:col-span-3 rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
              <p className="mb-4 text-lg font-bold text-gray-800 border-b border-orange-50 pb-2">Registrations by Company</p>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-orange-100 bg-orange-50/50">
                    <tr>
                      <th className="px-4 py-3 text-sm font-semibold text-gray-600">Company Name</th>
                      <th className="px-4 py-3 text-sm font-semibold text-gray-600">Total Bookings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-50">
                    {statsData.companyStats && statsData.companyStats.length > 0 ? (
                      statsData.companyStats.map((stat, index) => (
                        <tr key={index} className="hover:bg-orange-50/30 transition-colors">
                          <td className="px-4 py-3 font-medium text-gray-700">{stat.companyName}</td>
                          <td className="px-4 py-3 text-gray-900">
                            <span className="inline-block rounded-lg bg-orange-100 px-3 py-1 text-sm font-bold text-orange-700">
                              {stat.numRegistrations}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={2} className="px-4 py-10 text-center text-gray-400 italic">
                          No company-specific data available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {!error && !statsData && (
           <div className="py-16 text-center">
            <p className="text-gray-400">Loading data...</p>
          </div>
        )}
      </div>
    </div>
  );
}
