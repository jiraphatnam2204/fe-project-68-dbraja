import Link from "next/link";

interface Company {
    _id: string;
    name: string;
    business?: string;
    address?: string;
    province?: string;
    postalcode?: string;
    tel?: string;
    picture?: string;
    image?: string;
}

export default function CompanyCard({ company }: { company: Company }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col">
            <div className="h-36 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center relative overflow-hidden">
                {company.picture || company.image ? (
                    <img
                        src={company.picture ?? company.image}
                        alt={company.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <span className="text-white text-5xl font-black opacity-30 select-none">
                        {company.name?.charAt(0) ?? "C"}
                    </span>
                )}
                {company.business && (
                    <span className="absolute top-3 right-3 bg-white/90 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        {company.business}
                    </span>
                )}
            </div>

            {/* Card Body */}
            <div className="p-5 flex flex-col flex-1">
                <h2 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 leading-snug">
                    {company.name}
                </h2>

                {(company.address || company.province) && (
                    <p className="text-gray-400 text-sm mb-1 flex items-start gap-1.5">
                        <svg className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="line-clamp-1">
                            {[company.address, company.province].filter(Boolean).join(", ")}
                        </span>
                    </p>
                )}

                {company.tel && (
                    <p className="text-gray-400 text-sm mb-3 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-orange-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {company.tel}
                    </p>
                )}

                <div className="flex-1" />

                <div className="flex gap-2 mt-4">
                    <Link
                        href={`/companies/${company._id}`}
                        className="flex-1 text-center text-sm font-medium text-orange-600 border border-orange-300 py-2 rounded-xl hover:bg-orange-50 transition-colors"
                    >
                        ดูข้อมูล
                    </Link>
                    <Link
                        href={`/companies/${company._id}/register`}
                        className="flex-1 text-center text-sm font-semibold text-white bg-orange-500 py-2 rounded-xl hover:bg-orange-600 transition-colors shadow-sm"
                    >
                        สมัครเลย
                    </Link>
                </div>
            </div>
        </div>
    );
}
