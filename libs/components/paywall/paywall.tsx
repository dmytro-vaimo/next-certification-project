import SubscribeCTA from "@/libs/components/subscribe-cta/subscribe-cta";

const Paywall = ({ teaser }: { teaser: string }) => {
    return (
        <div>
            <div className="relative">
                <p className="text-lg leading-8 text-zinc-700">{teaser}</p>
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white" />
            </div>

            <div className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-10 text-center sm:px-10">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
                        <rect x="4" y="11" width="16" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                </span>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight">Subscribe to keep reading</h2>
                <p className="mx-auto mt-3 max-w-md text-zinc-600">
                    Get full access to every Vercel Daily story. It&apos;s free, needs no account, and you can unsubscribe at any time.
                </p>
                <div className="mt-8">
                    <SubscribeCTA />
                </div>
            </div>
        </div>
    );
};

export default Paywall;
