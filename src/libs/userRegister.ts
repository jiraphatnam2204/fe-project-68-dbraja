import { handleResponseError } from './errorUtils';

export default async function userRegister(
  userName: string,
  userTel: string,
  userEmail: string,
  userPassword: string
) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL;
  const response = await fetch(
    `${backendUrl}/api/v1/auth/register`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: userName,
        tel: userTel,
        email: userEmail,
        password: userPassword,
      }),
    }
  );

  if (!response.ok) {
    await handleResponseError(
      response,
      'Failed to create account. Please try again.'
    );
  }

  return await response.json();
}
