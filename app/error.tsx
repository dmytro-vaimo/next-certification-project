"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Link from "next/link";
import Container from "@/libs/components/container/container";
import { buttonStyles } from "@/libs/utils/button-styles";

const ErrorPage = ({ error, retry }: { error: unknown; retry: () => void }) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    // Server Component errors only expose a digest in production, which matches the server logs
    const digest = error instanceof Error && "digest" in error ? String(error.digest) : undefined;

    return (
        <main className="flex flex-1 items-center">
            <Container className="py-20 text-center sm:py-28">
                <h1 className="text-3xl font-semibold sm:text-4xl">Something went wrong</h1>
                <p className="mx-auto mt-4 max-w-md text-zinc-600">We couldn&apos;t load this page. Please try again in a moment.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button onClick={() => retry()} className={buttonStyles.primary}>
                        Try again
                    </button>
                    <Link href="/" className={buttonStyles.secondary}>
                        Back to homepage
                    </Link>
                </div>
                {digest && <p className="mt-6 font-mono text-xs text-zinc-400">Error ID: {digest}</p>}
            </Container>
        </main>
    );
};

export default ErrorPage;
