import { cookies } from "next/headers";

export async function isSubscribed() {
    return (await cookies()).get("subscribed")?.value === "true";
}
