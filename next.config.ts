import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        agentFeedback: true,
    },
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "i8qy5y6gxkdgdcv9.public.blob.vercel-storage.com",
            },
            {
                protocol: "https",
                hostname: "images.unsplash.com",
                pathname: "/photo-1542401886-65d6c61db217",
                search: "?auto=format&fit=crop&w=2400&q=80",
            },
        ],
    },
};

export default nextConfig;
