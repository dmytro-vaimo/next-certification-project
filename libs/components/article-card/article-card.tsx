import { ArticleItem } from "@/libs/api-helpers/articles/articles.types";
import Image from "next/image";
import Link from "next/link";
import { formatCategory, formatDate } from "@/libs/utils/format";

const ArticleCard = ({ article }: { article: ArticleItem }) => {
    return (
        <article className="group">
            <Link
                href={`/articles/${article.slug}`}
                className="flex flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
            >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100">
                    <Image
                        alt={article.title}
                        src={article.image}
                        fill
                        sizes="(min-width: 1152px) 352px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
                <span className="mt-4 text-xs font-semibold tracking-wide text-blue-600 uppercase">{formatCategory(article.category)}</span>
                <h3 className="mt-2 line-clamp-2 text-xl leading-snug font-semibold">{article.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-600">{article.excerpt}</p>
                <time dateTime={article.publishedAt} className="mt-3 text-xs text-zinc-500">
                    {formatDate(article.publishedAt)}
                </time>
            </Link>
        </article>
    );
};

export default ArticleCard;
