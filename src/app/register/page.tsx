'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import userRegister from '@/libs/userRegister';
import LoginRequired from '@/components/LoginRequired';

export default function Register() {
  const [name, setName] = useState('');
  const [tel, setTel] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState<string | null>(null);

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name || !tel || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    const telRegex = /^0[689]{1}\d{8}$/;
    if (!telRegex.test(tel)) {
      setError('Please enter a valid phone number (e.g., 0812345678)');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      const result = await userRegister(name, tel, email, password);
      console.log('Registration Successful:', result);

      setShowSuccessModal(true);
    } catch (error: any) {
      console.error('Error registering user:', error);
      setError(error.message || 'Failed to create account. Please try again.');
    }
  };

  const handleGoToLogin = () => {
    router.push('/api/auth/signin');
  };

  return (
    <div className="flex items-center justify-center bg-gray-50 !py-5">
      {showSuccessModal ? (
        <div className="bg-opacity-50 absolute inset-0 z-50 flex items-center justify-center bg-black backdrop-blur-sm">
          <div className="animate-fade-in-up w-full max-w-sm rounded-xl bg-white !p-8 text-center shadow-2xl">
            <h3 className="!mb-2 text-xl font-bold text-gray-900">
              Registration Successful!
            </h3>
            <p className="!mb-6 text-gray-600">
              Your account has been created successfully.
            </p>
            <button
              onClick={handleGoToLogin}
              className="w-full rounded-lg bg-blue-600 !px-4 !py-3 font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Go to Login Page
            </button>
          </div>
        </div>
      ) : null}

      <div className="w-full max-w-lg rounded-lg border border-gray-100 bg-white !p-8 shadow-md">
        <h2 className="!mb-6 text-center text-2xl font-bold text-gray-800">
          Create an Account
        </h2>

        {error ? (
          <div className="!mb-4 rounded border border-red-400 bg-red-100 !p-2 text-sm text-red-600">
            {error}
          </div>
        ) : null}

        <form className="!space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="!mt-1 block w-full rounded-md border border-gray-300 !px-3 !py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="tel"
              className="block text-sm font-medium text-gray-700"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="tel"
              name="tel"
              className="!mt-1 block w-full rounded-md border border-gray-300 !px-3 !py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
              placeholder="Your phone number"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="!mt-1 block w-full rounded-md border border-gray-300 !px-3 !py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="!mt-1 block w-full rounded-md border border-gray-300 !px-3 !py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="!mt-2 text-xs text-gray-600">
              * Password must be at least 6 characters.
            </p>
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="!mt-1 block w-full rounded-md border border-gray-300 !px-3 !py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 !px-4 !py-2 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
