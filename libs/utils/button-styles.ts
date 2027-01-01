const base =
    "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-wait disabled:opacity-60";

export const buttonStyles = {
    primary: `${base} bg-zinc-900 text-white hover:bg-zinc-700 cursor-pointer`,
    secondary: `${base} border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 cursor-pointer`,
};
