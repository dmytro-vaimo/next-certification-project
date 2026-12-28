const dateFormatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
});

// e.g. "2026-08-11T10:00:00.000Z" -> "August 11, 2026"
export function formatDate(date: string | number | Date): string {
    return dateFormatter.format(new Date(date));
}

// e.g. "web-development-tips" -> "Web Development Tips"
export function formatCategory(category: string): string {
    return category
        .split("-")
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
