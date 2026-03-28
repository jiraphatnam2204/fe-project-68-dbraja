'use client';

import { useState } from 'react';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function SignOutButton({ userName }: { userName?: string | null }) {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const router = useRouter();

  const handleSignOutClick = async () => {
    await signOut({ redirect: false });
    
    setShowSuccessModal(true);
  };

  const handleReturnToHomepage = () => {
    router.push('/');
    router.refresh(); 
  };

  return (
    <>
      <button
        onClick={handleSignOutClick}
        className="rounded-full bg-gray-100 !px-4 !py-2 text-sm font-medium text-gray-700 transition-all hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
      >
        Sign-Out of {userName}
      </button>
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black backdrop-blur-sm z-[100] flex items-center justify-center !p-4">
          
          <div className="bg-white rounded-2xl !p-8 max-w-sm w-full shadow-2xl text-center">

            <h3 className="text-xl font-bold text-gray-900 !mb-2">Signed Out Successfully!</h3>
            <p className="text-base text-gray-600 !mb-6">
              You have been successfully signed out of your account.
            </p>

            <div className="flex justify-center">
                <button
                    onClick={handleReturnToHomepage}
                    className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 !px-4 !py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                >
                    Return to Homepage
                </button>
              </div>
          </div>
        </div>
      )}
    </>
  );
}