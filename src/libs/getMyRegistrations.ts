import { handleResponseError } from './errorUtils';

export default async function getMyRegistrations(token: string) {
  const response = await fetch(
    `${process.env.BACKEND_URL}/api/v1/registrations`,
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
