import Image from "next/image";
import { parseInline } from "@/libs/utils/inline-markdown";

type ContentBlock =
    | { type: "paragraph"; text: string }
    | { type: "heading"; level: 2 | 3; text: string }
    | { type: "blockquote"; text: string }
    | { type: "unordered-list"; items: string[] }
    | { type: "ordered-list"; items: string[] }
    | { type: "image"; src: string; alt: string; caption?: string };

const ArticleContent = ({ blocks }: { blocks: ContentBlock[] }) => {
    console.log("blocks", blocks);
    return (
        <article>
            {blocks.map((block, i) => {
                switch (block.type) {
                    case "paragraph":
                        return <p key={i}>{parseInline(block.text)}</p>;
                    case "heading":
                        return block.level === 2 ? <h2 key={i}>{parseInline(block.text)}</h2> : <h3 key={i}>{parseInline(block.text)}</h3>;
                    case "blockquote":
                        return <blockquote key={i}>{parseInline(block.text)}</blockquote>;
                    case "unordered-list":
                        return (
                            <ul key={i}>
                                {block.items.map((item, j) => (
                                    <li key={j}>{parseInline(item)}</li>
                                ))}
                            </ul>
                        );
                    case "ordered-list":
                        return (
                            <ol key={i}>
                                {block.items.map((item, j) => (
                                    <li key={j}>{parseInline(item)}</li>
                                ))}
                            </ol>
                        );
                    case "image":
                        return (
                            <figure key={i}>
                                <Image src={block.src} alt={block.alt} fill className="object-cover" />
                                {block.caption && <figcaption>{block.caption}</figcaption>}
                            </figure>
                        );
                }
            })}
        </article>
    );
};
export default ArticleContent;
