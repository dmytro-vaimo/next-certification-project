"use client";

import { subscribe } from "@/libs/actions/subscription";

const SubscribeCTA = () => {
    return (
        <button
            onClick={() => {
                subscribe();
            }}
        >
            Subscribe
        </button>
    );
};

export default SubscribeCTA;
