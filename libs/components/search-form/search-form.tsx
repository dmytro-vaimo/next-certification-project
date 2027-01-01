"use client";

import { ChangeEvent, SubmitEvent, useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CategoryItem } from "@/libs/api-helpers/articles/articles.types";
import { buttonStyles } from "@/libs/utils/button-styles";

const fieldClassName =
    "h-11 rounded-lg border border-zinc-300 bg-white text-base text-zinc-900 transition-shadow focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/10 focus:outline-none";

const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 400;

const SearchForm = ({ categories }: { categories: CategoryItem[] }) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const urlQuery = searchParams.get("q") ?? "";
    const urlCategory = searchParams.get("category") ?? "";

    const [query, setQuery] = useState(urlQuery);
    const [category, setCategory] = useState(urlCategory);
    const [lastAppliedQuery, setLastAppliedQuery] = useState(urlQuery);
    const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
    const [prevUrlCategory, setPrevUrlCategory] = useState(urlCategory);

    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Sync local state when the URL changes from outside this form (e.g. header "Search" link, back/forward),
    // without overwriting what the user is still typing after a debounced update
    if (urlQuery !== prevUrlQuery) {
        setPrevUrlQuery(urlQuery);
        if (urlQuery !== lastAppliedQuery) {
            setQuery(urlQuery);
            setLastAppliedQuery(urlQuery);
        }
    }
    if (urlCategory !== prevUrlCategory) {
        setPrevUrlCategory(urlCategory);
        setCategory(urlCategory);
    }

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    function cancelDebounce() {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
            debounceRef.current = null;
        }
    }

    function updateParams(updates: { q?: string; category?: string }) {
        // Read the live URL so a delayed (debounced) update never overwrites newer params
        const params = new URLSearchParams(window.location.search);
        for (const [key, value] of Object.entries(updates)) {
            if (value) params.set(key, value);
            else params.delete(key);
        }

        const next = params.toString();
        if (next === new URLSearchParams(window.location.search).toString()) return;

        if (updates.q !== undefined) setLastAppliedQuery(updates.q);
        startTransition(() => {
            router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
        });
    }

    function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.target.value;
        setQuery(value);
        cancelDebounce();

        const trimmed = value.trim();
        if (!trimmed) {
            updateParams({ q: "" });
            return;
        }

        if (trimmed.length >= MIN_QUERY_LENGTH) {
            debounceRef.current = setTimeout(() => {
                debounceRef.current = null;
                updateParams({ q: trimmed });
            }, DEBOUNCE_MS);
        }
    }

    function handleCategoryChange(event: ChangeEvent<HTMLSelectElement>) {
        setCategory(event.target.value);
        updateParams({ category: event.target.value });
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        cancelDebounce();
        // Explicit submission bypasses the minimum length so short queries like "AI" can be searched
        updateParams({ q: query.trim(), category });
    }

    return (
        <form
            role="search"
            action="/search"
            onSubmit={handleSubmit}
            aria-busy={isPending}
            className="flex w-full flex-col gap-3 sm:flex-row"
        >
            <label htmlFor="search-query" className="sr-only">
                Search articles
            </label>
            <div className="relative min-w-0 flex-1">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                    id="search-query"
                    name="q"
                    type="search"
                    value={query}
                    onChange={handleQueryChange}
                    placeholder="Search articles…"
                    autoComplete="off"
                    className={`${fieldClassName} w-full pr-4 pl-10`}
                />
            </div>

            <label htmlFor="search-category" className="sr-only">
                Category
            </label>
            <select
                id="search-category"
                name="category"
                value={category}
                onChange={handleCategoryChange}
                className={`${fieldClassName} px-3 sm:w-52`}
            >
                <option value="">All categories</option>
                {categories.map((item) => (
                    <option key={item.slug} value={item.slug}>
                        {item.name}
                    </option>
                ))}
            </select>

            <button type="submit" disabled={isPending} className={`${buttonStyles.primary} h-11 px-6`}>
                {isPending ? "Searching…" : "Search"}
            </button>
        </form>
    );
};

export default SearchForm;
