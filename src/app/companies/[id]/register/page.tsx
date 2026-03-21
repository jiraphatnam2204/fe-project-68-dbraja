"use client"
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import createRegistration from "@/libs/createRegistration";
import LoginRequired from "@/components/LoginRequired";

interface Props {
    params: Promise<{ id: string }>;
}

export default function RegisterCompanyPage({ params }: Props) {
    const { id } = use(params);
    const { data: session, status } = useSession();
    const router = useRouter();

    const [bookingDate, setBookingDate] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!bookingDate) {
            setError("กรุณาเลือกวันที่สมัคร");
            return;
        }

        if (status !== "authenticated" || !(session?.user as any)?.token) {
            setError("กรุณาเข้าสู่ระบบก่อนสมัคร");
            return;
        }

        setLoading(true);
        try {
            const token = (session.user as any).token;
            await createRegistration(token, id, bookingDate);
            setSuccess(true);
        } catch (err: any) {
            setError(err.message || "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง");
        } finally {
            setLoading(false);
        }
    };

    if (status === "loading") {
        return (
            <div className="min-h-screen bg-orange-50 pt-[70px] flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-orange-500 border-t-transparent" />
            </div>
        );
    }

    if (status === "unauthenticated") {
        return <LoginRequired callbackUrl={`/companies/${id}/register`} />;
    }

    return (
        <div className="min-h-screen bg-orange-50 pt-[70px] pb-16 px-4">
            <div className="max-w-md mx-auto">
                {/* Back */}
                <div className="pt-8 mb-6">
                    <Link
                        href={`/companies/${id}`}
                        className="inline-flex items-center gap-2 text-sm text-orange-600 font-medium hover:text-orange-700 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        กลับไปดูข้อมูลบริษัท
                    </Link>
                </div>

                {/* Success Modal */}
                {success && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">สมัครสำเร็จ!</h3>
                            <p className="text-gray-500 text-sm mb-6">
                                คุณได้ลงทะเบียนเรียบร้อยแล้ว สามารถดูรายการสมัครได้ที่หน้า "การสมัครของฉัน"
                            </p>
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => router.push("/myregistrations")}
                                    className="w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition-colors text-sm"
                                >
                                    ดูการสมัครของฉัน
                                </button>
                                <button
                                    onClick={() => router.push("/companies")}
                                    className="w-full text-orange-600 border border-orange-300 font-medium py-3 rounded-xl hover:bg-orange-50 transition-colors text-sm"
                                >
                                    กลับไปดูบริษัทอื่น
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-400 to-orange-500 px-6 py-5">
                        <p className="text-orange-100 text-xs font-semibold uppercase tracking-widest mb-1">ลงทะเบียน</p>
                        <h1 className="text-white text-xl font-bold">สมัครเข้าร่วม Job Fair</h1>
                    </div>

                    <div className="p-6">
                        <div className="bg-orange-50 rounded-xl p-4 mb-6 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold text-sm shrink-0">
                                {session?.user?.name?.charAt(0) ?? "U"}
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium">ผู้สมัคร</p>
                                <p className="text-gray-800 font-semibold text-sm">{session?.user?.name}</p>
                                <p className="text-gray-500 text-xs">{session?.user?.email}</p>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
                                {error}
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    วันที่ต้องการเข้าพบ
                                </label>
                                <input
                                    type="date"
                                    min={"2022-05-11"}
                                    max={"2022-05-13"}
                                    value={bookingDate}
                                    onChange={(e) => setBookingDate(e.target.value)}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition"
                                />
                                <p className="text-xs text-gray-400 mt-1.5">
                                    * เลือกวันที่ต้องการเข้าพบกับบริษัท
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-sm shadow-sm flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                        กำลังส่ง...
                                    </>
                                ) : (
                                    "ยืนยันการสมัคร"
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
