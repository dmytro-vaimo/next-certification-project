import Link from "next/link";

// `compact` hides the wordmark on small screens so the header fits narrow phones
const Logo = ({ compact = false }: { compact?: boolean }) => {
    return (
        <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-base font-semibold tracking-tight whitespace-nowrap"
            aria-label="Vercel Daily home"
        >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900">
                <svg viewBox="0 0 76 65" className="h-3 w-3 text-white" aria-hidden>
                    <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
                </svg>
            </span>
            <span className={compact ? "hidden sm:inline" : undefined}>
                Vercel <span className="text-zinc-500">Daily</span>
            </span>
        </Link>
    );
};

export default Logo;
