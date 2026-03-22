import getCompanies from '@/libs/getCompanies';
import CompanyCard from '@/components/CompanyCard';
import { Company } from '@/types/common';
import { APP_CONFIG } from '@/config/constants';

export default async function CompaniesPage() {
  let companies: Company[] = [];
  let error = '';

  try {
    const data = await getCompanies();
    companies = data.data ?? data.companies ?? data ?? [];
  } catch (e) {
    error = 'Failed to load company data';
  }

  return (
    <div className="min-h-screen bg-orange-50 px-4 pt-4 pb-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="py-12 text-center">
          <span className="mb-4 inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-semibold tracking-widest text-orange-600 uppercase">
            {APP_CONFIG.FULL_NAME}
          </span>
          <h1 className="mb-3 text-4xl font-extrabold text-gray-900">
            Companies
          </h1>
          {!error && companies.length > 0 && (
            <p className="mt-2 text-lg font-medium text-gray-600">
              Discover {companies.length} amazing{' '}
              {companies.length === 1 ? 'company' : 'companies'}
            </p>
          )}
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-orange-400" />
        </div>

        {/* Error State */}
        {error && (
          <div className="py-16 text-center">
            <div className="mb-4 text-5xl">⚠️</div>
            <p className="font-medium text-red-500">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!error && companies.length === 0 && (
          <div className="py-16 text-center">
            <div className="mb-4 text-5xl">🏢</div>
            <p className="font-medium text-gray-400">
              No companies in the system yet
            </p>
          </div>
        )}

        {/* Company Cards Grid */}
        {!error && companies.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((company) => (
              <CompanyCard key={company._id} company={company} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
