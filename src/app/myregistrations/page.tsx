import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import getMyRegistrations from "@/libs/getMyRegistrations";
import Link from "next/link";
import MyRegistrationsClient from "./MyRegistrationsClient";
import LoginRequired from "@/components/LoginRequired";

export default async function MyRegistrationsPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        return (
            <div className="min-h-screen bg-orange-50 pt-[70px] flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-8 max-w-sm w-full text-center">
                    <div className="text-5xl mb-4">🔒</div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">กรุณาเข้าสู่ระบบ</h2>
                    <p className="text-gray-500 text-sm mb-6">คุณต้องเข้าสู่ระบบก่อนจึงจะดูรายการสมัครได้</p>
                    <Link
                        href="/api/auth/signin?callbackUrl=/myregistrations"
                        className="block w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition-colors text-sm"
                    >
                        เข้าสู่ระบบ
                    </Link>
                </div>
            </div>
        );
    }

    let registrations: any[] = [];
    let error = "";

    try {
        const token = (session.user as any).token;
        const data = await getMyRegistrations(token);
        registrations = data.data ?? data.registrations ?? data ?? [];
    } catch (e) {
        error = "ไม่สามารถโหลดข้อมูลการสมัครได้";
    }

    return (
        <div className="min-h-screen bg-orange-50 pt-[70px] pb-16 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="py-10">
                    <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-3">
                        บัญชีของฉัน
                    </span>
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-1">การสมัครของฉัน</h1>
                    <p className="text-gray-400 text-sm">รายการบริษัทที่คุณสมัครเข้าร่วม Job Fair</p>
                    <div className="mt-4 h-1 w-12 bg-orange-400 rounded-full" />
                </div>

                {/* Error */}
                {error && (
                    <div className="text-center py-16">
                        <div className="text-5xl mb-4">⚠️</div>
                        <p className="text-red-500 font-medium">{error}</p>
                    </div>
                )}

                {/* Empty */}
                {!error && registrations.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-2xl border border-orange-100 shadow-sm">
                        <div className="text-5xl mb-4">📋</div>
                        <p className="text-gray-800 font-semibold mb-2">ยังไม่มีรายการสมัคร</p>
                        <p className="text-gray-400 text-sm mb-6">คุณยังไม่ได้สมัครเข้าร่วมบริษัทใดเลย</p>
                        <Link
                            href="/companies"
                            className="inline-block bg-orange-500 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-orange-600 transition-colors text-sm"
                        >
                            ดูบริษัทที่ร่วมงาน →
                        </Link>
                    </div>
                )}

                {/* List */}
                {!error && registrations.length > 0 && (
                    <MyRegistrationsClient
                        registrations={registrations}
                        token={(session.user as any).token}
                    />
                )}
            </div>
        </div>
    );
}
