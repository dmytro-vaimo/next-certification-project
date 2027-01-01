export type ContentBlock =
    | { type: "paragraph"; text: string }
    | { type: "heading"; level: 2 | 3; text: string }
    | { type: "blockquote"; text: string }
    | { type: "unordered-list"; items: string[] }
    | { type: "ordered-list"; items: string[] }
    | { type: "image"; src: string; alt: string; caption?: string };

export interface ArticleItem {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    publishedAt: string;
    featured: boolean;
    content: ContentBlock[];
    author: {
        name: string;
        avatar: string;
    };
    image: string;
}

export interface FetchArticlesOptions {
    limit?: number;
    featured?: boolean;
    search?: string;
    category?: string;
}

export interface CategoryItem {
    slug: string;
    name: string;
    articleCount: number;
}

export interface BreakingNewsItem {
    id: string;
    headline: string;
    summary: string;
    category: string;
    publishedAt: string;
}
