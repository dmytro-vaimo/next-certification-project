import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArticleItem as TArticleItem } from "@/libs/api-helpers/articles/articles.types";
import { formatCategory, formatDate } from "@/libs/utils/format";
import ArticleItemWrapper from "./article-item.wrapper";
import { ArticleBodySkeleton } from "./article-item.skeleton";

const getInitials = (name: string) =>
    name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

const ArticleItem = ({ article }: { article: TArticleItem }) => {
    return (
        <article className="py-10 sm:py-16">
            <div className="mx-auto max-w-3xl text-center">
                <Link
                    href={`/search?category=${article.category}`}
                    className="text-sm font-semibold tracking-wider text-blue-600 uppercase hover:underline"
                >
                    {formatCategory(article.category)}
                </Link>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-5xl">{article.title}</h1>
                <div className="mt-6 flex items-center justify-center gap-3 text-sm text-zinc-600">
                    <span
                        aria-hidden
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white"
                    >
                        {getInitials(article.author.name)}
                    </span>
                    <span className="font-medium text-zinc-900">{article.author.name}</span>
                    <span aria-hidden className="text-zinc-300">
                        •
                    </span>
                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </div>
            </div>

            <div className="relative mx-auto mt-10 aspect-video max-w-5xl overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-100 sm:mt-12">
                <Image
                    alt={article.title}
                    src={article.image}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    className="object-cover"
                />
            </div>

            <div className="mx-auto mt-10 max-w-2xl sm:mt-14">
                <Suspense fallback={<ArticleBodySkeleton />}>
                    <ArticleItemWrapper article={article} />
                </Suspense>
            </div>
        </article>
    );
};

export default ArticleItem;
