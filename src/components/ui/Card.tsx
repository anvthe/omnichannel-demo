interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export default function Card({
                                 children,
                                 className = "",
                             }: CardProps) {
    return (
        <div
            className={`
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        shadow-sm
        transition-all
        duration-300
        hover:border-zinc-700
        ${className}
      `}
        >
            {children}
        </div>
    );
}