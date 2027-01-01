import { ArticleItem } from "@/libs/api-helpers/articles/articles.types";
import ArticleCard from "@/libs/components/article-card/article-card";
import ArticleCardSkeleton from "@/libs/components/article-card/articke-card.skeleton";

const gridClassName = "grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

const ArticleGrid = ({ articles }: { articles: ArticleItem[] }) => {
    return (
        <div className={gridClassName}>
            {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
};

export const ArticleGridSkeleton = ({ count = 3 }: { count?: number }) => {
    return (
        <div className={gridClassName} aria-busy="true" aria-label="Loading articles">
            {Array.from({ length: count }, (_, i) => (
                <ArticleCardSkeleton key={i} />
            ))}
        </div>
    );
};

export default ArticleGrid;
