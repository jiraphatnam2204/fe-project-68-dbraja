export default async function getUserProfile(token: string) {

    const response = await fetch(`https://be-project-68-dbraja.vercel.app/api/v1/auth/me`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    });

    if(!response.ok) {
        throw new Error("Failed to fetch user profile");
    }

    return await response.json();
}