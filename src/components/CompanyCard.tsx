import Link from 'next/link';
import { Company } from '@/types/common';

export default function CompanyCard({ company }: { company: Company }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-orange-400 to-orange-600">
        {company.picture || company.image ? (
          <img
            src={company.picture ?? company.image}
            alt={company.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-5xl font-black text-white opacity-30 select-none">
            {company.name?.charAt(0) ?? 'C'}
          </span>
        )}
        {company.business && (
          <span className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-orange-600 shadow-sm">
            {company.business}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="mb-1 line-clamp-2 text-lg leading-snug font-bold text-gray-900">
          {company.name}
        </h2>

        {(company.address || company.province) && (
          <p className="mb-1 flex items-start gap-1.5 text-sm text-gray-400">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="line-clamp-1">
              {[company.address, company.province].filter(Boolean).join(', ')}
            </span>
          </p>
        )}

        {company.tel && (
          <p className="mb-3 flex items-center gap-1.5 text-sm text-gray-400">
            <svg
              className="h-4 w-4 shrink-0 text-orange-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            {company.tel}
          </p>
        )}

        <div className="flex-1" />

        <div className="mt-4 flex gap-2">
          <Link
            href={`/companies/${company._id}`}
            className="flex-1 rounded-xl border border-orange-300 py-2 text-center text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
          >
            Info
          </Link>
          <Link
            href={`/companies/${company._id}/register`}
            className="flex-1 rounded-xl bg-orange-500 py-2 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
          >
            Apply
          </Link>
        </div>
      </div>
    </div>
  );
}
