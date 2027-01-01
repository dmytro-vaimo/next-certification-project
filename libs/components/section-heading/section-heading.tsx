import { ReactNode } from "react";

interface SectionHeadingProps {
    id?: string;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
}

const SectionHeading = ({ id, title, description, action }: SectionHeadingProps) => {
    return (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
                <h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {title}
                </h2>
                {description && <p className="mt-1 text-sm text-zinc-500">{description}</p>}
            </div>
            {action}
        </div>
    );
};

export default SectionHeading;
