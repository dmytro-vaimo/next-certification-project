import { fetchBreakingNews } from "@/libs/api-helpers/articles";
import Container from "@/libs/components/container/container";

const barClassName = "border-b border-zinc-200 bg-zinc-50";

const BreakingNewsBar = async () => {
    const breakingNews = await fetchBreakingNews();

    if (!breakingNews) return null;

    return (
        <div className={barClassName}>
            <Container className="flex h-12 items-center gap-3 text-sm">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-white uppercase">
                    <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    Breaking
                </span>
                <p className="truncate font-medium text-zinc-800">{breakingNews.headline}</p>
            </Container>
        </div>
    );
};

export const BreakingNewsBarSkeleton = () => <div aria-hidden className={`${barClassName} h-12`} />;

export default BreakingNewsBar;
