import Image from "next/image";
import Link from "next/link";
import Container from "@/libs/components/container/container";
import { buttonStyles } from "@/libs/utils/button-styles";

// Must match the images.remotePatterns entry in next.config.ts exactly (path + query)
const HERO_IMAGE_URL = "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=2400&q=80";

const Hero = () => {
    return (
        <section className="relative isolate overflow-hidden border-b border-zinc-200">
            <Image
                src={HERO_IMAGE_URL}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
                className="-z-20 object-cover object-bottom"
            />
            <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-linear-to-b from-white/75 via-white/35 to-transparent md:bg-linear-to-r md:from-white/80 md:via-white/40"
            />

            <Container className="flex min-h-[460px] flex-col justify-center py-16 sm:min-h-[560px]">
                <div className="max-w-xl">
                    <p className="text-sm font-semibold tracking-wider text-zinc-700 uppercase">Vercel Daily</p>
                    <h1 className="mt-3 text-5xl leading-[1.05] font-semibold text-balance text-zinc-900 sm:text-6xl">
                        News and insights for the people building the web
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-pretty text-zinc-700">
                        Product launches, engineering deep dives and customer stories from across the Vercel ecosystem, all in one place.
                    </p>
                    <div className="mt-8">
                        <Link href="/search" className={buttonStyles.primary}>
                            Browse all articles
                        </Link>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default Hero;
