export default async function getCompany(id: string) {
    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/companies/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch company");
    }

    return await response.json();
}
