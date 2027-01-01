import type { Metadata } from "next";
import { Geist_Mono, Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/libs/components/header/header";
import Footer from "@/libs/components/footer/footer";
import { SubscriptionProvider } from "@/libs/components/subscription-provider/subscription-provider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, baseOpenGraph } from "@/libs/utils/metadata";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const newsreader = Newsreader({
    variable: "--font-newsreader",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_NAME,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    openGraph: {
        ...baseOpenGraph,
        title: SITE_NAME,
        description: SITE_DESCRIPTION,
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${inter.variable} ${newsreader.variable} ${geistMono.variable} h-full antialiased`}>
            <body className="flex min-h-full flex-col bg-white font-sans text-zinc-900">
                <SubscriptionProvider>
                    <Header />
                    {children}
                    <Footer />
                </SubscriptionProvider>
            </body>
        </html>
    );
}
