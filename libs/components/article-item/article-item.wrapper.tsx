import { ArticleItem as TArticleItem } from "@/libs/api-helpers/articles/articles.types";
import ArticleItem from "./article-item";
import { isSubscribed } from "@/libs/utils/subscription";

const ArticleItemWrapper = async ({ article }: { article: TArticleItem }) => {
    const isUserSubscribed = await isSubscribed();

    return <ArticleItem article={article} isUserSubscribed={isUserSubscribed} />;
};

export default ArticleItemWrapper;
