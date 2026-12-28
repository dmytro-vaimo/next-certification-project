import { isSubscribed } from "@/libs/utils/subscription";
import HeaderSubscribeToggle from "./header-subscribe-toggle";

const HeaderSubscribeToggleWrapper = async () => {
    const isUserSubscribed = await isSubscribed();

    return <HeaderSubscribeToggle isUserSubscribed={isUserSubscribed} />;
};

export default HeaderSubscribeToggleWrapper;
