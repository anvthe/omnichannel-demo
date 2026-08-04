interface StatCardProps {
    title: string;
    value: string;
    color: string;
}

export default function StatCard({
                                     title,
                                     value,
                                     color,
                                 }: StatCardProps) {
    return (
        <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-5">
            <p className="text-sm text-zinc-400">
                {title}
            </p>

            <h2 className={`text-3xl font-bold mt-2 ${color}`}>
                {value}
            </h2>

            <p className="text-xs text-zinc-500 mt-2">
                +12% from yesterday
            </p>
        </div>
    );
}