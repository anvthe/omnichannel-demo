interface BadgeProps {
    children: React.ReactNode;
    color?: "purple" | "green" | "blue" | "red";
}

export default function Badge({
                                  children,
                                  color = "purple",
                              }: BadgeProps) {
    const styles = {
        purple: "bg-violet-600 text-white",
        green: "bg-green-600 text-white",
        blue: "bg-blue-600 text-white",
        red: "bg-red-600 text-white",
    };

    return (
        <span
            className={`
        rounded-full
        px-3
        py-1
        text-xs
        font-medium
        ${styles[color]}
      `}
        >
      {children}
    </span>
    );
}