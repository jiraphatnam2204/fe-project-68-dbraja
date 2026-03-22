import { handleResponseError } from './errorUtils';

export default async function deleteRegistration(
  token: string,
  registrationId: string
) {
  const response = await fetch(
    `${process.env.BACKEND_URL}/api/v1/registrations/${registrationId}`,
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
