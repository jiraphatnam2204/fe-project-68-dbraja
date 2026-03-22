import { handleResponseError } from './errorUtils';

export default async function createRegistration(
  token: string,
  companyId: string,
  apptDate: string
) {
  const response = await fetch(
    `${process.env.BACKEND_URL}/api/v1/registrations`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        apptDate,
        company: companyId,
      }),
    }
  );

  if (!response.ok) {
    await handleResponseError(response, 'Failed to register');
  }

  return await response.json();
}
