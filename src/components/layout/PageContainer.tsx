interface Props {
    children: React.ReactNode;
}

export default function PageContainer({
                                          children,
                                      }: Props) {
    return (
        <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
            {children}
        </section>
    );
}