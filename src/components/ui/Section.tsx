interface SectionProps {
    title: string;
    children: React.ReactNode;
}

export default function Section({
                                    title,
                                    children,
                                }: SectionProps) {
    return (
        <section>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-500">
                {title}
            </h3>

            {children}
        </section>
    );
}