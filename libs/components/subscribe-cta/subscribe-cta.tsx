"use client";

import { useSubscription } from "@/libs/components/subscription-provider/subscription-provider";
import { buttonStyles } from "@/libs/utils/button-styles";

const SubscribeCTA = () => {
    const { isPending, setSubscription } = useSubscription();

    return (
        <button
            onClick={() => setSubscription(true)}
            disabled={isPending}
            aria-busy={isPending}
            className={`${buttonStyles.primary} h-11 px-6 text-base`}
        >
            {isPending ? "Subscribing…" : "Subscribe to read"}
        </button>
    );
};

export default SubscribeCTA;
