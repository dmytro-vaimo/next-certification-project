"use client";

import { subscribe, unsubscribe } from "@/libs/actions/subscription";

const HeaderSubscribeToggle = ({ isUserSubscribed }: { isUserSubscribed: boolean }) => {
    return <button onClick={isUserSubscribed ? unsubscribe : subscribe}>{isUserSubscribed ? "Unsubscribe" : "Subscribe"}</button>;
};

export default HeaderSubscribeToggle;
