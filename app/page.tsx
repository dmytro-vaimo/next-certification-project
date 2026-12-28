import { fetchArticles } from "@/libs/api-helpers/articles";
import { Suspense } from "react";
import BreakingNewsBar from "@/libs/components/breaking-news-bar/breaking-news-bar";
import ArticleCard from "@/libs/components/article-card/article-card";
import Hero from "@/libs/components/hero/hero";
import Skeleton from "@/libs/components/skeleton/skeleton";

export default async function Home() {
    const articles = await fetchArticles(6, true);

    return (
        <main className="flex flex-1 w-full flex-col">
            <Suspense fallback={<Skeleton className="h-14" />}>
                <BreakingNewsBar />
            </Suspense>

            <Hero title="Welcome to Our News Site" subtitle="Stay updated with the latest news" />

            {articles.length > 0 && (
                <div className="grid grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <ArticleCard article={article} key={article.id} />
                    ))}
                </div>
            )}
        </main>
    );
}
