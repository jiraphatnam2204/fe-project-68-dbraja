import { handleResponseError } from './errorUtils';

export default async function updateRegistration(
  token: string,
  registrationId: string,
  apptDate: string
) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL;
  const response = await fetch(
    `${backendUrl}/api/v1/registrations/${registrationId}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ apptDate }),
    }
  );

  if (!response.ok) {
    await handleResponseError(response, 'Failed to update registration');
  }

  return await response.json();
}
