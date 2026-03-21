export default async function updateRegistration(token: string, registrationId: string, apptDate: string) {
    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/registrations/${registrationId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ apptDate }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMessage = errorData?.error || errorData?.message || "Failed to update registration";
        throw new Error(errorMessage);
    }

    return await response.json();
}
