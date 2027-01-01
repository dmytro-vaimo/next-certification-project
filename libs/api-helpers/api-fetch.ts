import "server-only";

// The API sits behind Vercel Deployment Protection. The bypass token is a secret: keep it in a
// server-only env var (never NEXT_PUBLIC_) so it is never bundled into client code.
export const apiFetch = (path: string) => {
    const bypassToken = process.env.API_PROTECTION_BYPASS_TOKEN;

    return fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
        headers: bypassToken ? { "x-vercel-protection-bypass": bypassToken } : undefined,
    });
};
