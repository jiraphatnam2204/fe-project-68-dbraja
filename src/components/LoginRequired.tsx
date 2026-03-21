import Link from "next/link";

interface Props {
    callbackUrl?: string;
}

export default function LoginRequired({ callbackUrl = "/" }: Props) {
    return (
        <div className="min-h-screen bg-orange-50 pt-[70px] flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-8 max-w-sm w-full text-center">
                <div className="text-5xl mb-4">🔒</div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">กรุณาเข้าสู่ระบบ</h2>
                <p className="text-gray-500 text-sm mb-6">คุณต้องเข้าสู่ระบบก่อนจึงจะดำเนินการได้</p>
                <Link
                    href={`/api/auth/signin?callbackUrl=${callbackUrl}`}
                    className="block w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition-colors text-sm"
                >
                    เข้าสู่ระบบ
                </Link>
            </div>
        </div>
    );
}
