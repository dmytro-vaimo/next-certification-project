"use server";
import { cookies } from "next/headers";

export async function unsubscribe() {
    (await cookies()).delete("subscribed");
}

export async function subscribe() {
    (await cookies()).set("subscribed", "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        // no maxAge/expires = session cookie
    });
}
