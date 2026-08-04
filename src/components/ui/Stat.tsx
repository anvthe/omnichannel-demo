interface StatProps {
    label: string;
    value: string;
}

export default function Stat({
                                 label,
                                 value,
                             }: StatProps) {
    return (
        <div>
            <p className="text-sm text-zinc-500">
                {label}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-white">
                {value}
            </h2>
        </div>
    );
}