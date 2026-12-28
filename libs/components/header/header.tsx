import Link from "next/link";
import HeaderSubscribeToggleWrapper from "@/libs/components/header-subscribe-toggle/header-subscribe-toggle.wrapper";
import { Suspense } from "react";

const Header = () => {
    return (
        <header className="flex justify-between">
            <nav>
                <ul className="flex space-x-4">
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/search">Search</Link>
                    </li>
                </ul>
            </nav>

            <Suspense fallback={<div>Loading...</div>}>
                <HeaderSubscribeToggleWrapper />
            </Suspense>
        </header>
    );
};

export default Header;
