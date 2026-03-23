import { handleResponseError } from './errorUtils';

export default async function getMyRegistrations(token: string) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL;
  const response = await fetch(
    `${backendUrl}/api/v1/registrations`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    await handleResponseError(response, 'Failed to fetch registrations');
  }

  return await response.json();
}
