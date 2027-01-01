import Skeleton from "@/libs/components/skeleton/skeleton";

const ArticleCardSkeleton = () => {
    return (
        <div>
            <Skeleton className="aspect-[16/10] w-full rounded-xl" />
            <Skeleton className="mt-4 h-3 w-24" />
            <Skeleton className="mt-3 h-6 w-11/12" />
            <Skeleton className="mt-2 h-6 w-2/3" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-5/6" />
            <Skeleton className="mt-3 h-3 w-28" />
        </div>
    );
};

export default ArticleCardSkeleton;
