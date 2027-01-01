import Link from "next/link";
import { Suspense } from "react";
import HeaderSubscribeToggleWrapper from "@/libs/components/header-subscribe-toggle/header-subscribe-toggle.wrapper";
import Container from "@/libs/components/container/container";
import Logo from "@/libs/components/logo/logo";
import Skeleton from "@/libs/components/skeleton/skeleton";

const navLinkClassName = "rounded-md px-2 py-2 sm:px-3 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900";

const Header = () => {
    return (
        <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/85 backdrop-blur">
            <Container className="flex h-16 items-center justify-between gap-4">
                <div className="flex items-center gap-2 sm:gap-8">
                    <Logo compact />
                    <nav aria-label="Main">
                        <ul className="flex items-center text-sm font-medium">
                            <li>
                                <Link href="/" className={navLinkClassName}>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/search" className={navLinkClassName}>
                                    Search
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                <Suspense fallback={<Skeleton className="h-10 w-28 rounded-lg" />}>
                    <HeaderSubscribeToggleWrapper />
                </Suspense>
            </Container>
        </header>
    );
};

export default Header;
