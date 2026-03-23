'use client';
import { useState } from 'react';
import Link from 'next/link';
import deleteRegistration from '@/libs/deleteRegistration';
import updateRegistration from '@/libs/updateRegistration';
import { Registration } from '@/types/common';
import { APP_CONFIG } from '@/config/constants';

interface Props {
  registrations: Registration[];
  token: string;
  currentUserRole?: string;
}

export default function MyRegistrationsClient({
  registrations: initial,
  token,
  currentUserRole,
}: Props) {
  const [registrations, setRegistrations] = useState<Registration[]>(initial);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const minDate = APP_CONFIG.BOOKING.MIN_DATE;
  const maxDate = APP_CONFIG.BOOKING.MAX_DATE;

  const handleCancel = async (id: string) => {
    setCancelingId(id);
    setError(null);
    try {
      await deleteRegistration(token, id);
      setRegistrations((prev) => prev.filter((r) => r._id !== id));
    } catch (err: any) {
      setError(err.message || 'Cannot cancel. Please try again.');
    } finally {
      setCancelingId(null);
      setConfirmId(null);
    }
  };

  const handleEditStart = (reg: Registration) => {
    const current = reg.apptDate ?? '';
    setEditDate(current ? current.split('T')[0] : '');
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
            ? { ...r, apptDate: updated.data?.apptDate ?? editDate }
            : r
        )
      );
      setEditingId(null);
    } catch (err: any) {
      setError(err.message || 'Cannot update. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <>
      {/* Confirm Delete Modal */}
      {confirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <svg
                className="h-7 w-7 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-900">
              Confirm Cancellation?
            </h3>
            <p className="mb-6 text-sm text-gray-500">
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmId(null)}
                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
              >
                No, Keep it
              </button>
              <button
                onClick={() => handleCancel(confirmId)}
                disabled={cancelingId === confirmId}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-60"
              >
                {cancelingId === confirmId ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  'Confirm Cancel'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          Total{' '}
          <span className="font-bold text-orange-600">
            {registrations.length}
          </span>{' '}
          items
        </span>
        <Link
          href="/company"
          className="text-sm font-medium text-orange-600 transition-colors hover:text-orange-700"
        >
          + Book more companies
        </Link>
      </div>

      {/* Global Error */}
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Cards */}
      <div className="space-y-4">
        {registrations.map((reg, index) => {
          const company = reg.company ?? {};
          const companyName =
            company.name ?? reg.companyName ?? 'Unknown Company';
          const companyBusiness = company.business ?? '';
          const companyProvince = company.province ?? '';
          const bookingDate = reg.apptDate ?? '';
          const isEditing = editingId === reg._id;

          const registrantId =
            typeof reg.user === 'object' && reg.user !== null
              ? reg.user._id || reg.user.id
              : reg.user;

          const registrantName =
            (typeof reg.user === 'object' && reg.user !== null
              ? reg.user.name
              : null) || 'Unknown User';

          const registrantRole =
            typeof reg.user === 'object' && reg.user !== null
              ? reg.user.role
              : null;

          // console.log("Component Data:", { registrantName, registrantId, currentUserRole });
          // console.log(reg.user);

          return (
            <div
              key={reg._id}
              className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-stretch">
                {/* Left accent */}
                <div className="w-1.5 shrink-0 rounded-l-2xl bg-gradient-to-b from-orange-400 to-orange-500" />

                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-600">
                          #{index + 1}
                        </span>
                        {companyBusiness && (
                          <span className="text-xs text-gray-400">
                            {companyBusiness}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-2 truncate text-base leading-snug font-bold text-gray-900">
                        {companyName}
                      </h3>

                      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                        {companyProvince && (
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <svg
                              className="h-3.5 w-3.5 text-orange-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.657a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            {companyProvince}
                          </span>
                        )}

                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <svg
                            className="h-3.5 w-3.5 text-orange-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                          <span className="font-semibold text-gray-600">
                            {registrantName ? (
                              <>
                                {registrantName}{' '}
                                {currentUserRole === 'admin' &&
                                  registrantRole && (
                                    <span className="text-[10px] font-normal text-gray-400 uppercase">
                                      ({registrantRole})
                                    </span>
                                  )}
                              </>
                            ) : (
                              <>User ID: {registrantId || 'Unknown ID'}</>
                            )}
                          </span>
                        </span>
                      </div>

                      {/* Booking Date Section */}
                      <div className="mt-2 border-t border-orange-50 pt-2">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="date"
                              min={minDate}
                              max={maxDate}
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                              className="rounded-lg border border-orange-300 px-3 py-1.5 text-sm text-gray-800 transition focus:ring-2 focus:ring-orange-300 focus:outline-none"
                            />
                            <button
                              onClick={() => handleUpdate(reg._id)}
                              disabled={updatingId === reg._id}
                              className="flex items-center gap-1 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
                            >
                              {updatingId === reg._id ? (
                                <span className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                              ) : (
                                'Save'
                              )}
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-xs text-gray-400 transition-colors hover:text-gray-600"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <svg
                              className="h-3.5 w-3.5 shrink-0 text-orange-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <span className="text-xs font-medium text-gray-600">
                              {formatDate(bookingDate)}
                            </span>
                            <button
                              onClick={() => handleEditStart(reg)}
                              className="ml-1 text-xs text-orange-500 underline transition-colors hover:text-orange-700"
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      {company._id && (
                        <Link
                          href={`/companies/${company._id}`}
                          className="text-xs font-medium whitespace-nowrap text-orange-600 underline hover:text-orange-700"
                        >
                          View Company
                        </Link>
                      )}
                      <button
                        onClick={() => setConfirmId(reg._id)}
                        className="rounded-lg border border-red-200 px-3 py-1 text-xs font-medium whitespace-nowrap text-red-500 transition-colors hover:bg-red-50 hover:text-red-700"
                      >
                        Cancel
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
