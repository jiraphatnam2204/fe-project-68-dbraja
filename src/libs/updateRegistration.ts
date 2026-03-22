import { handleResponseError } from './errorUtils';

export default async function updateRegistration(
  token: string,
  registrationId: string,
  apptDate: string
) {
  const response = await fetch(
    `${process.env.BACKEND_URL}/api/v1/registrations/${registrationId}`,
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
