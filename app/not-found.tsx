import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/libs/components/container/container";
import { buttonStyles } from "@/libs/utils/button-styles";

export const metadata: Metadata = {
    title: "Page not found",
};

const NotFound = () => {
    return (
        <main className="flex flex-1 items-center">
            <Container className="py-20 text-center sm:py-28">
                <p className="text-sm font-semibold tracking-wider text-blue-600 uppercase">404</p>
                <h1 className="mt-3 text-4xl font-semibold text-balance sm:text-5xl">This story doesn&apos;t exist</h1>
                <p className="mx-auto mt-4 max-w-md text-lg text-zinc-600">
                    The page you&apos;re looking for may have been moved or never existed. Try searching for it instead.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link href="/" className={buttonStyles.primary}>
                        Back to homepage
                    </Link>
                    <Link href="/search" className={buttonStyles.secondary}>
                        Search articles
                    </Link>
                </div>
            </Container>
        </main>
    );
};

export default NotFound;
