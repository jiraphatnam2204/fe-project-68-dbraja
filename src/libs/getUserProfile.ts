import { handleResponseError } from './errorUtils';

export default async function getUserProfile(token: string) {
  const response = await fetch(`${process.env.BACKEND_URL}/api/v1/auth/me`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    await handleResponseError(response, 'Failed to fetch user profile');
  }

  return await response.json();
}
