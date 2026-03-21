import getCompanies from "@/libs/getCompanies";
import CompanyCard from "@/components/CompanyCard";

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

export default async function CompaniesPage() {
    let companies: Company[] = [];
    let error = "";

    try {
        const data = await getCompanies();
        companies = data.data ?? data.companies ?? data ?? [];
    } catch (e) {
        error = "ไม่สามารถโหลดข้อมูลบริษัทได้";
    }

    return (
        <div className="min-h-screen bg-orange-50 pt-4 pb-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center py-12">
                    <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
                        Job Fair 2022
                    </span>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
                        บริษัทที่ร่วมงาน
                    </h1>
                    <div className="mt-4 h-1 w-16 bg-orange-400 rounded-full mx-auto" />
                </div>

                {/* Error State */}
                {error && (
                    <div className="text-center py-16">
                        <div className="text-5xl mb-4">⚠️</div>
                        <p className="text-red-500 font-medium">{error}</p>
                    </div>
                )}

                {/* Empty State */}
                {!error && companies.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-5xl mb-4">🏢</div>
                        <p className="text-gray-400 font-medium">ยังไม่มีบริษัทในระบบ</p>
                    </div>
                )}

                {/* Company Cards Grid */}
                {!error && companies.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {companies.map((company) => (
                            <CompanyCard key={company._id} company={company} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
