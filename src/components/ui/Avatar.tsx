interface AvatarProps {
    name: string;
    size?: "sm" | "md" | "lg";
}

export default function Avatar({
                                   name,
                                   size = "md",
                               }: AvatarProps) {
    const sizes = {
        sm: "h-8 w-8 text-xs",
        md: "h-12 w-12 text-base",
        lg: "h-16 w-16 text-xl",
    };

    return (
        <div
            className={`
        flex
        items-center
        justify-center
        rounded-full
        bg-gradient-to-br
        from-violet-500
        to-blue-500
        font-bold
        text-white
        ${sizes[size]}
      `}
        >
            {name.charAt(0)}
        </div>
    );
}