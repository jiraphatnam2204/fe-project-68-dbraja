import Link from "next/link";
import getCompany from "@/libs/getCompany";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function CompanyDetailPage({ params }: Props) {
    const { id } = await params;

    let company: any = null;
    let error = "";

    try {
        const data = await getCompany(id);
        company = data.data ?? data;
    } catch (e) {
        error = "ไม่สามารถโหลดข้อมูลบริษัทได้";
    }

    if (error || !company) {
        return (
            <div className="min-h-screen bg-orange-50 pt-[70px] flex items-center justify-center">
                <div className="text-center">
                    <div className="text-5xl mb-4">⚠️</div>
                    <p className="text-red-500 font-medium mb-4">{error || "ไม่พบข้อมูลบริษัท"}</p>
                    <Link href="/companies" className="text-orange-600 underline text-sm">
                        ← กลับไปหน้าบริษัท
                    </Link>
                </div>
            </div>
        );
    }

    const fields = [
        { label: "ประเภทธุรกิจ", value: company.business, icon: "🏭" },
        { label: "ที่อยู่", value: company.address, icon: "📍" },
        { label: "จังหวัด", value: company.province, icon: "🗺️" },
        { label: "รหัสไปรษณีย์", value: company.postalcode, icon: "📮" },
        { label: "เบอร์โทรศัพท์", value: company.tel, icon: "📞" },
        { label: "เว็บไซต์", value: company.website, icon: "🌐" },
    ].filter((f) => f.value);

    return (
        <div className="min-h-screen bg-orange-50 pt-[70px] pb-16 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Back */}
                <div className="pt-8 mb-6">
                    <Link
                        href="/companies"
                        className="inline-flex items-center gap-2 text-sm text-orange-600 font-medium hover:text-orange-700 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        กลับไปรายการบริษัท
                    </Link>
                </div>

                {/* Hero Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
                    {/* Banner */}
                    <div className="h-44 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center relative">
                        {company.picture || company.image ? (
                            <img
                                src={company.picture ?? company.image}
                                alt={company.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-white text-8xl font-black opacity-20 select-none">
                                {company.name?.charAt(0) ?? "C"}
                            </span>
                        )}
                        {company.business && (
                            <span className="absolute top-4 right-4 bg-white/90 text-orange-600 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                                {company.business}
                            </span>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-7">
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">{company.name}</h1>

                        <div className="space-y-4">
                            {fields.map((field) => (
                                <div key={field.label} className="flex items-start gap-3">
                                    <span className="text-xl">{field.icon}</span>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">
                                            {field.label}
                                        </p>
                                        {field.label === "เว็บไซต์" ? (
                                            <a
                                                href={field.value}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-orange-600 underline text-sm"
                                            >
                                                {field.value}
                                            </a>
                                        ) : (
                                            <p className="text-gray-800 text-sm font-medium">{field.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="mt-8 pt-6 border-t border-orange-100">
                            <Link
                                href={`/companies/${id}/register`}
                                className="block w-full text-center bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition-colors shadow-sm text-sm"
                            >
                                สมัครเข้าร่วมบริษัทนี้ →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
