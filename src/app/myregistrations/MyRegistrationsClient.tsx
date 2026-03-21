"use client"
import { useState } from "react";
import Link from "next/link";
import deleteRegistration from "@/libs/deleteRegistration";
import updateRegistration from "@/libs/updateRegistration";

interface Props {
    registrations: any[];
    token: string;
}

export default function MyRegistrationsClient({ registrations: initial, token }: Props) {
    const [registrations, setRegistrations] = useState(initial);
    const [cancelingId, setCancelingId] = useState<string | null>(null);
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editDate, setEditDate] = useState("");
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const minDate = "2022-05-11";
    const maxDate = "2022-05-13";

    const handleCancel = async (id: string) => {
        setCancelingId(id);
        setError(null);
        try {
            await deleteRegistration(token, id);
            setRegistrations((prev) => prev.filter((r) => r._id !== id));
        } catch (err: any) {
            setError(err.message || "ไม่สามารถยกเลิกได้ กรุณาลองอีกครั้ง");
        } finally {
            setCancelingId(null);
            setConfirmId(null);
        }
    };

    const handleEditStart = (reg: any) => {
        const current = reg.apptDate ?? "";
        setEditDate(current ? current.split("T")[0] : "");
        setEditingId(reg._id);
    };

    const handleUpdate = async (id: string) => {
        if (!editDate) return;
        setUpdatingId(id);
        setError(null);
        try {
            const updated = await updateRegistration(token, id, editDate);
            setRegistrations((prev) =>
                prev.map((r) =>
                    r._id === id
                        ? { ...r, bookingDate: updated.data?.bookingDate ?? editDate }
                        : r
                )
            );
            setEditingId(null);
        } catch (err: any) {
            setError(err.message || "ไม่สามารถอัปเดตได้ กรุณาลองอีกครั้ง");
        } finally {
            setUpdatingId(null);
        }
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return "-";
        try {
            return new Date(dateStr).toLocaleDateString("en-GB", {
                year: "numeric",
                month: "long",
                day: "numeric",
            });
        } catch {
            return dateStr;
        }
    };

    return (
        <>
            {/* Confirm Delete Modal */}
            {confirmId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                    <div className="bg-white rounded-2xl shadow-2xl p-7 max-w-sm w-full text-center">
                        <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">ยืนยันการยกเลิก?</h3>
                        <p className="text-gray-500 text-sm mb-6">การกระทำนี้ไม่สามารถเลิกทำได้</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmId(null)}
                                className="flex-1 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
                            >
                                ไม่ยกเลิก
                            </button>
                            <button
                                onClick={() => handleCancel(confirmId)}
                                disabled={cancelingId === confirmId}
                                className="flex-1 bg-red-500 text-white font-semibold py-2.5 rounded-xl hover:bg-red-600 disabled:opacity-60 transition-colors text-sm flex items-center justify-center gap-2"
                            >
                                {cancelingId === confirmId ? (
                                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                ) : "ยืนยันยกเลิก"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Summary */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500">
                    ทั้งหมด <span className="font-bold text-orange-600">{registrations.length}</span> รายการ
                </span>
                <Link href="/companies" className="text-sm text-orange-600 font-medium hover:text-orange-700 transition-colors">
                    + สมัครบริษัทเพิ่ม
                </Link>
            </div>

            {/* Global Error */}
            {error && (
                <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
                    {error}
                </div>
            )}

            {/* Cards */}
            <div className="space-y-4">
                {registrations.map((reg, index) => {
                    const company = reg.company ?? {};
                    const companyName = company.name ?? reg.companyName ?? "บริษัทไม่ระบุ";
                    const companyBusiness = company.business ?? "";
                    const companyProvince = company.province ?? "";
                    const bookingDate = reg.apptDate ?? "";
                    const isEditing = editingId === reg._id;

                    return (
                        <div
                            key={reg._id}
                            className="bg-white rounded-2xl border border-orange-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-stretch">
                                {/* Left accent */}
                                <div className="w-1.5 bg-gradient-to-b from-orange-400 to-orange-500 shrink-0 rounded-l-2xl" />

                                <div className="flex-1 p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-xs bg-orange-100 text-orange-600 font-bold px-2 py-0.5 rounded-full">
                                                    #{index + 1}
                                                </span>
                                                {companyBusiness && (
                                                    <span className="text-xs text-gray-400">{companyBusiness}</span>
                                                )}
                                            </div>

                                            <h3 className="text-base font-bold text-gray-900 leading-snug mb-2 truncate">
                                                {companyName}
                                            </h3>

                                            {companyProvince && (
                                                <span className="flex items-center gap-1 text-xs text-gray-400 mb-2">
                                                    <svg className="w-3.5 h-3.5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    {companyProvince}
                                                </span>
                                            )}

                                            {/* Booking Date Section */}
                                            <div className="mt-2 pt-2 border-t border-orange-50">
                                                {isEditing ? (
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="date"
                                                            min={minDate}
                                                            max={maxDate}
                                                            value={editDate}
                                                            onChange={(e) => setEditDate(e.target.value)}
                                                            className="border border-orange-300 rounded-lg px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300 transition"
                                                        />
                                                        <button
                                                            onClick={() => handleUpdate(reg._id)}
                                                            disabled={updatingId === reg._id}
                                                            className="bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-orange-600 disabled:opacity-60 transition-colors flex items-center gap-1"
                                                        >
                                                            {updatingId === reg._id ? (
                                                                <span className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent" />
                                                            ) : "บันทึก"}
                                                        </button>
                                                        <button
                                                            onClick={() => setEditingId(null)}
                                                            className="text-gray-400 text-xs hover:text-gray-600 transition-colors"
                                                        >
                                                            ยกเลิก
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-2">
                                                        <svg className="w-3.5 h-3.5 text-orange-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                        <span className="text-xs text-gray-600 font-medium">
                                                            {formatDate(bookingDate)}
                                                        </span>
                                                        <button
                                                            onClick={() => handleEditStart(reg)}
                                                            className="text-xs text-orange-500 hover:text-orange-700 underline transition-colors ml-1"
                                                        >
                                                            แก้ไข
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            {company._id && (
                                                <Link
                                                    href={`/companies/${company._id}`}
                                                    className="text-xs text-orange-600 font-medium hover:text-orange-700 underline whitespace-nowrap"
                                                >
                                                    ดูบริษัท
                                                </Link>
                                            )}
                                            <button
                                                onClick={() => setConfirmId(reg._id)}
                                                className="text-xs text-red-500 font-medium hover:text-red-700 transition-colors whitespace-nowrap border border-red-200 px-3 py-1 rounded-lg hover:bg-red-50"
                                            >
                                                ยกเลิก
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
