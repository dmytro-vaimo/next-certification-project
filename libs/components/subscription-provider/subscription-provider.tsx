"use client";

import { createContext, ReactNode, useContext, useTransition } from "react";
import { subscribe, unsubscribe } from "@/libs/actions/subscription";

interface SubscriptionContextValue {
    isPending: boolean;
    setSubscription: (shouldSubscribe: boolean) => void;
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
    const [isPending, startTransition] = useTransition();

    // isPending stays true until the refreshed route from the Server Action is committed
    const setSubscription = (shouldSubscribe: boolean) => {
        startTransition(async () => {
            await (shouldSubscribe ? subscribe() : unsubscribe());
        });
    };

    return <SubscriptionContext.Provider value={{ isPending, setSubscription }}>{children}</SubscriptionContext.Provider>;
};

export const useSubscription = () => {
    const context = useContext(SubscriptionContext);
    if (!context) throw new Error("useSubscription must be used within a SubscriptionProvider");
    return context;
};
