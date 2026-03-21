export default async function getCompanies() {
    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/companies`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch companies");
    }

    return await response.json();
}
