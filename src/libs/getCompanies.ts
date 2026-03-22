import { handleResponseError } from './errorUtils';

export default async function getCompanies() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL;
  const response = await fetch(`${backendUrl}/api/v1/companies`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    await handleResponseError(response, 'Failed to fetch companies');
  }

  return await response.json();
}
