import Link from "next/link";
import type { ReactNode } from "react";

type InlineRule = {
    // Must not use the "g" flag; it's added internally when scanning.
    pattern: RegExp;
    render: (match: RegExpExecArray, key: string) => ReactNode;
};

const SAFE_HREF = /^(https?:\/\/|mailto:|\/|#)/i;

// Order matters: when two rules match at the same position, the earlier one wins.
const rules: InlineRule[] = [
    {
        // [label](href)
        pattern: /\[([^\]]+)\]\(([^)\s]+)\)/,
        render: ([raw, label, href], key) => {
            if (!SAFE_HREF.test(href)) return raw;
            const isExternal = /^https?:\/\//i.test(href);
            return (
                <Link
                    key={key}
                    href={href}
                    {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                >
                    {parseInline(label, key)}
                </Link>
            );
        },
    },
    {
        // **bold**
        pattern: /\*\*(.+?)\*\*/,
        render: ([, content], key) => <strong key={key}>{parseInline(content, key)}</strong>,
    },
];

const globalRules = rules.map((rule) => ({ ...rule, pattern: new RegExp(rule.pattern.source, "g") }));

// e.g. "Go to [name.com](https://name.com/) **now**" -> ["Go to ", <Link/>, " ", <strong/>]
export function parseInline(text: string, keyPrefix = "md"): ReactNode[] {
    const nodes: ReactNode[] = [];
    let cursor = 0;

    while (cursor < text.length) {
        let earliest: { rule: (typeof globalRules)[number]; match: RegExpExecArray } | null = null;

        for (const rule of globalRules) {
            rule.pattern.lastIndex = cursor;
            const match = rule.pattern.exec(text);
            if (match && (!earliest || match.index < earliest.match.index)) {
                earliest = { rule, match };
            }
        }

        if (!earliest) break;

        const { rule, match } = earliest;
        if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
        nodes.push(rule.render(match, `${keyPrefix}-${nodes.length}`));
        cursor = match.index + match[0].length;
    }

    if (cursor < text.length) nodes.push(text.slice(cursor));
    return nodes;
}
