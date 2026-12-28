import { ArticleItem as TArticleItem } from "@/libs/api-helpers/articles/articles.types";
import Image from "next/image";
import { formatCategory, formatDate } from "@/libs/utils/format";
import SubscribeCTA from "@/libs/components/subscribe-cta/subscribe-cta";
import ArticleContent from "@/libs/components/article-content/article-content";

const ArticleItem = ({ article, isUserSubscribed }: { article: TArticleItem; isUserSubscribed: boolean }) => {
    console.log("article", article);
    return (
        <div className="flex flex-col items-center gap-4">
            <p>{formatCategory(article.category)}</p>
            <p>{formatDate(article.publishedAt)}</p>
            <h1>{article.title}</h1>

            <div className="relative aspect-[4/3] max-w-[800px] w-full">
                <Image alt={article.title} src={article.image} fill className="object-cover" />
            </div>

            {isUserSubscribed ? (
                <ArticleContent blocks={article.content} />
            ) : (
                <div>
                    <p>{article.excerpt}</p>
                    <p>Please sign in to view the content.</p>
                    <SubscribeCTA />
                </div>
            )}
        </div>
    );
};

export default ArticleItem;
