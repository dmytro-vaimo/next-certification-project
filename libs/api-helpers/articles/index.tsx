import { cacheLife } from "next/cache";
import { ArticleItem, BreakingNewsItem } from "./articles.types";

export const fetchArticles = async (limit: number = 6, isFeatured: boolean = false): Promise<ArticleItem[]> => {
    "use cache";
    cacheLife({ revalidate: 60 });

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles?limit=${limit}&featured=${isFeatured}`);
    const articles = await res.json();
    if (articles.success) return articles.data;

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
