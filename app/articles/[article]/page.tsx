import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { fetchArticleItem, fetchArticles, fetchTrendingArticles } from "@/libs/api-helpers/articles";
import ArticleItem from "@/libs/components/article-item/article-item";
import ArticleGrid, { ArticleGridSkeleton } from "@/libs/components/article-grid/article-grid";
import Container from "@/libs/components/container/container";
import SectionHeading from "@/libs/components/section-heading/section-heading";
import { baseOpenGraph } from "@/libs/utils/metadata";

interface ArticlePageProps {
    params: Promise<{
        article: string;
    }>;
}

export async function generateStaticParams() {
    // Fetching the same articles as shown on the HP,
    // but could potentially get more
    const articles = await fetchArticles({ limit: 6, featured: true });
    return articles.map((article) => ({ article: article.slug }));
}

export const generateMetadata = async ({ params }: ArticlePageProps): Promise<Metadata> => {
    const { article } = await params;

    const articleItem = await fetchArticleItem(article);

    if (!articleItem) {
        notFound();
    }

    return {
        title: articleItem.title,
        description: articleItem.excerpt,
        authors: [{ name: articleItem.author.name }],
        openGraph: {
            ...baseOpenGraph,
            type: "article",
            title: articleItem.title,
            description: articleItem.excerpt,
            url: `/articles/${articleItem.slug}`,
            publishedTime: articleItem.publishedAt,
            authors: [articleItem.author.name],
            images: [{ url: articleItem.image, alt: articleItem.title }],
        },
    };
};

const TrendingArticles = async ({ articlesToExclude }: { articlesToExclude?: string[] }) => {
    const trending = await fetchTrendingArticles(articlesToExclude);

    if (!trending || !trending.length) return null;

    return <ArticleGrid articles={trending.slice(0, 3)} />;
};

const ArticlePage = async ({ params }: ArticlePageProps) => {
    const { article } = await params;

    const articleItem = await fetchArticleItem(article);

    if (!articleItem) {
        return notFound();
    }

    return (
        <main className="flex-1">
            <Container>
                <ArticleItem article={articleItem} />

                <section aria-labelledby="trending-heading" className="border-t border-zinc-200 py-12 sm:py-16">
                    <SectionHeading id="trending-heading" title="Trending now" description="What other readers are enjoying right now" />
                    <Suspense fallback={<ArticleGridSkeleton count={3} />}>
                        <TrendingArticles articlesToExclude={[articleItem.id]} />
                    </Suspense>
                </section>
            </Container>
        </main>
    );
};

export default ArticlePage;
