import { fetchBreakingNews } from "@/libs/api-helpers/articles";

const BreakingNewsBar = async () => {
    const breakingNews = await fetchBreakingNews();

    return (
        <div className="bg-red-600 text-white p-4">
            <p>Breaking News: {breakingNews?.headline}</p>
        </div>
    );
};

export default BreakingNewsBar;
