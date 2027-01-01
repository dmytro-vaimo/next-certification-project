import { cacheLife } from "next/cache";
import Container from "@/libs/components/container/container";
import Logo from "@/libs/components/logo/logo";

async function getCurrentYear() {
    "use cache";
    cacheLife("days");
    return new Date().getFullYear();
}

const Footer = async () => {
    const year = await getCurrentYear();

    return (
        <footer className="border-t border-zinc-200 bg-zinc-50">
            <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
                <Logo />
                <p className="text-sm text-zinc-500">&copy; {year} Vercel Daily · Dmytro Sereda Next.js Certification</p>
            </Container>
        </footer>
    );
};

export default Footer;
