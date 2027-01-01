import Link from "next/link";
import { Suspense } from "react";
import { fetchArticles } from "@/libs/api-helpers/articles";
import BreakingNewsBar, { BreakingNewsBarSkeleton } from "@/libs/components/breaking-news-bar/breaking-news-bar";
import ArticleGrid from "@/libs/components/article-grid/article-grid";
import Container from "@/libs/components/container/container";
import Hero from "@/libs/components/hero/hero";
import SectionHeading from "@/libs/components/section-heading/section-heading";

export default async function Home() {
    const articles = await fetchArticles({ limit: 6, featured: true });

    return (
        <main className="flex-1">
            <Suspense fallback={<BreakingNewsBarSkeleton />}>
                <BreakingNewsBar />
            </Suspense>

            <Hero />

            <Container>
                {articles.length > 0 && (
                    <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-20 py-12 sm:py-16">
                        <SectionHeading
                            id="featured-heading"
                            title="Featured articles"
                            action={
                                <Link href="/search" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                                    View all articles →
                                </Link>
                            }
                        />
                        <ArticleGrid articles={articles} />
                    </section>
                )}
            </Container>
        </main>
    );
}
