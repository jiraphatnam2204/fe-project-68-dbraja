export default async function getMyRegistrations(token: string) {
    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/registrations/`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch registrations");
    }

    return await response.json();
}
