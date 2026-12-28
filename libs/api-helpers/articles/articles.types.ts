export interface ArticleItem {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    publishedAt: string;
    featured: boolean;
    content: any[];
    author: {
        name: string;
        avatar: string;
    };
    image: string;
}

export interface BreakingNewsItem {
    id: string;
    headline: string;
    summary: string;
    category: string;
    publishedAt: string;
}
