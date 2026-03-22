export async function handleResponseError(
  response: Response,
  defaultMessage: string
): Promise<never> {
  let errorMessage = defaultMessage;
  try {
    const errorData = await response.json();
    errorMessage = errorData?.error || errorData?.message || defaultMessage;
  } catch {
    // Fallback if response is not JSON
  }
  throw new Error(errorMessage);
}
