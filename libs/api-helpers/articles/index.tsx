import { cacheLife } from "next/cache";
import { ArticleItem, BreakingNewsItem, CategoryItem, FetchArticlesOptions } from "./articles.types";

export const fetchArticles = async ({ limit = 6, featured, search, category }: FetchArticlesOptions = {}): Promise<ArticleItem[]> => {
    "use cache";
    // Search results are long-tail and should stay close to the source; listings can live longer
    if (search || category) {
        cacheLife("minutes");
    } else {
        cacheLife("hours");
    }

    const params = new URLSearchParams({ limit: String(limit) });
    if (featured !== undefined) params.set("featured", String(featured));
    if (search) params.set("search", search);
    if (category) params.set("category", category);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles?${params.toString()}`);
    const articles = await res.json();
    if (articles.success) return articles.data;

    return [];
};

export const fetchCategories = async (): Promise<CategoryItem[]> => {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`);
    const categories = await res.json();

    if (categories.success && categories.data) return categories.data;

    return [];
};

export const fetchArticleItem = async (slug: string): Promise<ArticleItem | null> => {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles/${slug}`);
    const article = await res.json();

    if (article.success && article.data) return article.data;

    return null;
};

export const fetchBreakingNews = async (): Promise<BreakingNewsItem | null> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/breaking-news`);
    const breakingNews = await res.json();

    if (breakingNews.success && breakingNews.data) return breakingNews.data;

    return null;
};

export const fetchTrendingArticles = async (articlesToExclude: string[] = []): Promise<ArticleItem[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/articles/trending${articlesToExclude.length ? `?exclude=${articlesToExclude.join(",")}` : ""}`,
    );
    const trendingArticles = await res.json();

    if (trendingArticles.success && trendingArticles.data) return trendingArticles.data;

    return [];
};
