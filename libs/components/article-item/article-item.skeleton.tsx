import Container from "@/libs/components/container/container";
import Skeleton from "@/libs/components/skeleton/skeleton";

export const ArticleBodySkeleton = () => {
    return (
        <div className="space-y-4" aria-busy="true" aria-label="Loading article">
            {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} className={`h-5 ${i % 3 === 2 ? "w-2/3" : "w-full"}`} />
            ))}
        </div>
    );
};

const ArticleItemSkeleton = () => {
    return (
        <Container className="py-10 sm:py-16">
            <div className="mx-auto flex max-w-3xl flex-col items-center">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="mt-5 h-10 w-full" />
                <Skeleton className="mt-3 h-10 w-3/4" />
                <Skeleton className="mt-6 h-9 w-56 rounded-full" />
            </div>
            <Skeleton className="mx-auto mt-10 aspect-video max-w-5xl rounded-2xl sm:mt-12" />
            <div className="mx-auto mt-10 max-w-2xl sm:mt-14">
                <ArticleBodySkeleton />
            </div>
        </Container>
    );
};

export default ArticleItemSkeleton;
