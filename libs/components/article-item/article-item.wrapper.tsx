import { ArticleItem as TArticleItem } from "@/libs/api-helpers/articles/articles.types";
import { isSubscribed } from "@/libs/utils/subscription";
import ArticleContent from "@/libs/components/article-content/article-content";
import Paywall from "@/libs/components/paywall/paywall";

const ArticleItemWrapper = async ({ article }: { article: TArticleItem }) => {
    const isUserSubscribed = await isSubscribed();

    return isUserSubscribed ? <ArticleContent blocks={article.content} /> : <Paywall teaser={article.excerpt} />;
};

export default ArticleItemWrapper;
