import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { fetchArticles, fetchCategories } from "@/libs/api-helpers/articles";
import SearchForm from "@/libs/components/search-form/search-form";
import ArticleGrid, { ArticleGridSkeleton } from "@/libs/components/article-grid/article-grid";
import Container from "@/libs/components/container/container";
import SectionHeading from "@/libs/components/section-heading/section-heading";
import Skeleton from "@/libs/components/skeleton/skeleton";
import { buttonStyles } from "@/libs/utils/button-styles";
import { formatCategory } from "@/libs/utils/format";
import { baseOpenGraph } from "@/libs/utils/metadata";

type SearchParams = PageProps<"/search">["searchParams"];

const getParam = (value: string | string[] | undefined) => (typeof value === "string" ? value.trim() : "");

const ResultsSkeleton = () => (
    <div>
        <div className="mb-8">
            <Skeleton className="h-8 w-56" />
            <Skeleton className="mt-2 h-4 w-32" />
        </div>
        <ArticleGridSkeleton count={3} />
    </div>
);

export const generateMetadata = async ({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> => {
    const params = await searchParams;
    const query = getParam(params.q);
    const category = getParam(params.category);
    const categoryLabel = category ? formatCategory(category) : "";

    const title = !query && !category ? "Search" : query ? `Results for "${query}"` : categoryLabel;
    const description =
        !query && !category
            ? "Find stories by keyword or browse by category."
            : `Search results${query ? ` for "${query}"` : ""}${categoryLabel ? ` in ${categoryLabel}` : ""}`;

    return {
        title,
        description,
        openGraph: {
            ...baseOpenGraph,
            title,
            description,
        },
        robots: { index: false, follow: true },
    };
};

const SearchResultsList = async ({ query, category }: { query: string; category: string }) => {
    const isSearching = Boolean(query || category);
    const articles = await fetchArticles({ limit: 5, search: query, category });
    const categoryLabel = category ? formatCategory(category) : "";

    if (!articles.length) {
        return (
            <div className="rounded-2xl border border-dashed border-zinc-300 px-6 py-16 text-center">
                <p className="text-lg font-semibold">No articles found</p>
                <p className="mx-auto mt-2 max-w-md text-zinc-600">
                    {query ? <>Nothing matched &ldquo;{query}&rdquo;</> : "Nothing matched your filters"}
                    {categoryLabel && <> in {categoryLabel}</>}. Try a different keyword or category.
                </p>
                <Link href="/search" className={`${buttonStyles.secondary} mt-6`}>
                    Clear search
                </Link>
            </div>
        );
    }

    const title = !isSearching ? "Latest articles" : query ? <>Results for &ldquo;{query}&rdquo;</> : categoryLabel;
    const description = isSearching
        ? `${articles.length} ${articles.length === 1 ? "article" : "articles"}${query && categoryLabel ? ` in ${categoryLabel}` : ""}`
        : "The most recent stories from Vercel Daily";

    return (
        <section aria-labelledby="results-heading">
            <SectionHeading id="results-heading" title={title} description={description} />
            <ArticleGrid articles={articles} />
        </section>
    );
};

const SearchResults = async ({ searchParams }: { searchParams: SearchParams }) => {
    const params = await searchParams;
    const query = getParam(params.q);
    const category = getParam(params.category);

    return (
        <Suspense key={`${query}|${category}`} fallback={<ResultsSkeleton />}>
            <SearchResultsList query={query} category={category} />
        </Suspense>
    );
};

const SearchPage = async ({ searchParams }: PageProps<"/search">) => {
    const categories = await fetchCategories();

    return (
        <main className="flex-1">
            <Container className="py-10 sm:py-16">
                <header className="max-w-2xl">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Search</h1>
                    <p className="mt-2 text-lg text-zinc-600">Find stories by keyword or browse by category.</p>
                </header>

                <div className="mt-8">
                    <Suspense fallback={<Skeleton className="h-[156px] w-full rounded-lg sm:h-11" />}>
                        <SearchForm categories={categories} />
                    </Suspense>
                </div>

                <div className="mt-12 border-t border-zinc-200 pt-12">
                    <Suspense fallback={<ResultsSkeleton />}>
                        <SearchResults searchParams={searchParams} />
                    </Suspense>
                </div>
            </Container>
        </main>
    );
};

export default SearchPage;
