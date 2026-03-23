import { handleResponseError } from './errorUtils';

export default async function deleteRegistration(
  token: string,
  registrationId: string
) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL;
  const response = await fetch(
    `${backendUrl}/api/v1/registrations/${registrationId}`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    await handleResponseError(response, 'Failed to cancel registration');
  }

  return await response.json();
}
