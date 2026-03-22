import { RegistrationStats } from '@/types/common';
import { handleResponseError } from './errorUtils';

export default async function getRegistrationStats(token: string): Promise<RegistrationStats> {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL;
  const response = await fetch(`${backendUrl}/api/v1/registrations/stats`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    await handleResponseError(response, 'Failed to fetch registration stats');
  }

  return await response.json();
}
