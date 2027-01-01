"use client";

import { useSubscription } from "@/libs/components/subscription-provider/subscription-provider";
import { buttonStyles } from "@/libs/utils/button-styles";

const HeaderSubscribeToggle = ({ isUserSubscribed }: { isUserSubscribed: boolean }) => {
    const { isPending, setSubscription } = useSubscription();

    if (isUserSubscribed) {
        return (
            <div className="flex items-center gap-3">
                <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-600/20 sm:inline-flex">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Subscribed
                </span>
                <button onClick={() => setSubscription(false)} disabled={isPending} aria-busy={isPending} className={buttonStyles.secondary}>
                    {isPending ? "Unsubscribing…" : "Unsubscribe"}
                </button>
            </div>
        );
    }

    return (
        <button onClick={() => setSubscription(true)} disabled={isPending} aria-busy={isPending} className={buttonStyles.primary}>
            {isPending ? "Subscribing…" : "Subscribe"}
        </button>
    );
};

export default HeaderSubscribeToggle;
