import { handleResponseError } from './errorUtils';

export default async function getCompany(id: string) {
  const response = await fetch(
    `${process.env.BACKEND_URL}/api/v1/companies/${id}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    await handleResponseError(response, 'Failed to fetch company');
  }

  return await response.json();
}
