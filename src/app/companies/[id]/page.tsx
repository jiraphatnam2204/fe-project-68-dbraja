import Link from 'next/link';
import getCompany from '@/libs/getCompany';
import { Company } from '@/types/common';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CompanyDetailPage({ params }: Props) {
  const { id } = await params;

  let company: Company | null = null;
  let error = '';

  try {
    const data = await getCompany(id);
    company = data.data ?? data;
  } catch (e) {
    error = 'Failed to load company data';
  }

  if (error || !company) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50 pt-[70px]">
        <div className="text-center">
          <div className="mb-4 text-5xl">⚠️</div>
          <p className="mb-4 font-medium text-red-500">
            {error || 'Company information not found'}
          </p>
          <Link href="/companies" className="text-sm text-orange-600 underline">
            ← Back to Companies
          </Link>
        </div>
      </div>
    );
  }

  const fields = [
    { label: 'Business', value: company.business, icon: '🏭' },
    { label: 'Address', value: company.address, icon: '📍' },
    { label: 'Province', value: company.province, icon: '🗺️' },
    { label: 'Postalcode', value: company.postalcode, icon: '📮' },
    { label: 'Phone', value: company.tel, icon: '📞' },
    { label: 'Website', value: company.website, icon: '🌐' },
  ].filter((f) => f.value);

  return (
    <div className="min-h-screen bg-orange-50 px-4 pt-[70px] pb-16">
      <div className="mx-auto max-w-2xl">
        {/* Back */}
        <div className="mb-6 pt-8">
          <Link
            href="/companies"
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
            Back to Companies
          </Link>
        </div>

        {/* Hero Card */}
        <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
          {/* Banner */}
          <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600">
            {company.picture || company.image ? (
              <img
                src={company.picture ?? company.image}
                alt={company.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-8xl font-black text-white opacity-20 select-none">
                {company.name?.charAt(0) ?? 'C'}
              </span>
            )}
            {company.business && (
              <span className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-orange-600 shadow">
                {company.business}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-7">
            <h1 className="mb-6 text-2xl font-extrabold text-gray-900">
              {company.name}
            </h1>

            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.label} className="flex items-start gap-3">
                  <span className="text-xl">{field.icon}</span>
                  <div>
                    <p className="mb-0.5 text-xs font-medium tracking-wider text-gray-400 uppercase">
                      {field.label}
                    </p>
                    {field.label === 'Website' ? (
                      <a
                        href={field.value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-orange-600 underline"
                      >
                        {field.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-gray-800">
                        {field.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 border-t border-orange-100 pt-6">
              <Link
                href={`/companies/${id}/register`}
                className="block w-full rounded-xl bg-orange-500 py-3 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
              >
                Apply to this company →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
