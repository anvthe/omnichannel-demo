interface PageHeaderProps {
    title: string;
    description?: string;
    action?: React.ReactNode;
}

export default function PageHeader({
                                       title,
                                       description,
                                       action,
                                   }: PageHeaderProps) {
    return (
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
            <div>
                <h1 className="text-2xl font-bold text-white">
                    {title}
                </h1>

                {description && (
                    <p className="mt-1 text-sm text-zinc-400">
                        {description}
                    </p>
                )}
            </div>

            {action}
        </div>
    );
}