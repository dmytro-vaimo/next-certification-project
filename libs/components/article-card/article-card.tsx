import { ArticleItem } from "@/libs/api-helpers/articles/articles.types";
import Image from "next/image";
import Link from "next/link";
import { formatCategory, formatDate } from "@/libs/utils/format";

const ArticleCard = ({ article }: { article: ArticleItem }) => {
    return (
        <div key={article.id}>
            <Link href={`/articles/${article.slug}`}>
                <div className="aspect-[4/3] relative object-fit">
                    <Image alt={article.title} src={article.image} fill className="object-cover" />
                </div>
                <p>{formatCategory(article.category)}</p>
                <p>{article.title}</p>
                <p>{article.excerpt}</p>
                <p>{formatDate(article.publishedAt)}</p>
            </Link>
        </div>
    );
};

export default ArticleCard;
