export default async function deleteRegistration(token: string, registrationId: string) {
    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/registrations/${registrationId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMessage = errorData?.error || errorData?.message || "Failed to cancel registration";
        throw new Error(errorMessage);
    }

    return await response.json();
}
