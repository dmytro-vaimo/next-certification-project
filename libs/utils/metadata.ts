import type { Metadata } from "next";

export const SITE_NAME = "Vercel Daily";
export const SITE_DESCRIPTION = "News and insights for the people building the web: product launches, engineering deep dives and customer stories.";

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL on deployments; fall back to the local dev server
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const DEFAULT_OG_IMAGE = {
    url: "https://images.unsplash.com/photo-1542401886-65d6c61db217?fit=crop&w=1200&h=630&q=80&fm=jpg",
    width: 1200,
    height: 630,
    alt: "Sand dunes stretching to the horizon at dusk",
};

// Nested metadata fields are replaced (not merged) per segment, so pages defining `openGraph` must spread this
export const baseOpenGraph = {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
} satisfies NonNullable<Metadata["openGraph"]>;
