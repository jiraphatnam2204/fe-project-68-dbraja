export default async function createRegistration(token: string, companyId: string, apptDate: string) {
    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/registrations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
            apptDate,
            company: companyId,
        }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMessage = errorData?.error || errorData?.message || "Failed to register";
        throw new Error(errorMessage);
    }

    return await response.json();
}
