import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost";
}

export default function Button({
                                   variant = "primary",
                                   className = "",
                                   children,
                                   ...props
                               }: ButtonProps) {
    const styles = {
        primary:
            "bg-violet-600 hover:bg-violet-700 text-white",

        secondary:
            "bg-zinc-800 hover:bg-zinc-700 text-white",

        ghost:
            "hover:bg-zinc-800 text-zinc-300",
    };

    return (
        <button
            {...props}
            className={`
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-xl
        px-4
        py-2.5
        text-sm
        font-medium
        transition-all
        duration-200
        ${styles[variant]}
        ${className}
      `}
        >
            {children}
        </button>
    );
}