import Image from "next/image";
import { parseInline } from "@/libs/utils/inline-markdown";
import type { ContentBlock } from "@/libs/api-helpers/articles/articles.types";

const ArticleContent = ({ blocks }: { blocks: ContentBlock[] }) => {
    return (
        <div className="space-y-6 text-lg leading-8 text-zinc-700 [&_a]:font-medium [&_a]:text-zinc-900 [&_a]:underline [&_a]:decoration-zinc-300 [&_a]:underline-offset-4 [&_a:hover]:decoration-zinc-900 [&_strong]:font-semibold [&_strong]:text-zinc-900">
            {blocks.map((block, i) => {
                switch (block.type) {
                    case "paragraph":
                        return <p key={i}>{parseInline(block.text)}</p>;
                    case "heading":
                        return block.level === 2 ? (
                            <h2 key={i} className="pt-4 text-2xl font-semibold tracking-tight text-zinc-900">
                                {parseInline(block.text)}
                            </h2>
                        ) : (
                            <h3 key={i} className="pt-2 text-xl font-semibold tracking-tight text-zinc-900">
                                {parseInline(block.text)}
                            </h3>
                        );
                    case "blockquote":
                        return (
                            <blockquote key={i} className="border-l-4 border-zinc-900 pl-5 text-xl text-zinc-900 italic">
                                {parseInline(block.text)}
                            </blockquote>
                        );
                    case "unordered-list":
                        return (
                            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-zinc-400">
                                {block.items.map((item, j) => (
                                    <li key={j}>{parseInline(item)}</li>
                                ))}
                            </ul>
                        );
                    case "ordered-list":
                        return (
                            <ol key={i} className="list-decimal space-y-2 pl-6 marker:text-zinc-400">
                                {block.items.map((item, j) => (
                                    <li key={j}>{parseInline(item)}</li>
                                ))}
                            </ol>
                        );
                    case "image":
                        return (
                            <figure key={i} className="py-2">
                                <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100">
                                    <Image
                                        src={block.src}
                                        alt={block.alt}
                                        fill
                                        sizes="(min-width: 672px) 672px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                {block.caption && (
                                    <figcaption className="mt-3 text-center text-sm text-zinc-500">{block.caption}</figcaption>
                                )}
                            </figure>
                        );
                }
            })}
        </div>
    );
};
export default ArticleContent;
