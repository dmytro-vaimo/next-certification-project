import { notFound } from "next/navigation";
import { fetchArticleItem, fetchArticles } from "@/libs/api-helpers/articles";
import ArticleItemWrapper from "@/libs/components/article-item/article-item.wrapper";
import { Suspense } from "react";
import ArticleItem from "@/libs/components/article-item/article-item";

interface ArticlePageProps {
    params: Promise<{
        article: string;
    }>;
}

export async function generateStaticParams() {
    // Fetching the same articles as shown on the HP,
    // but could potentially get more
    const articles = await fetchArticles(6, true);
    return articles.map((article) => ({ article: article.slug }));
}

const ArticlePage = async ({ params }: ArticlePageProps) => {
    const { article } = await params;

    const articleItem = await fetchArticleItem(article);
    console.log("articleItem", articleItem);

    if (!articleItem) {
        return notFound();
    }

    return (
        <main className="flex flex-1 w-full flex-col">
            <Suspense fallback={<ArticleItem article={articleItem} isUserSubscribed={false} />}>
                <ArticleItemWrapper article={articleItem} />
            </Suspense>
        </main>
    );
};

export default ArticlePage;
