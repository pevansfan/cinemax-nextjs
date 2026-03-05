// components/BaseButton.tsx
import React from "react";
import clsx from "clsx";

type BaseButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "text" | "icon";
};

export default function BaseButton({
    children,
    className,
    variant = "text",
    ...props
}: BaseButtonProps) {
    return (
        <button
            {...props}
            className={clsx(
                // styles communs
                "cursor-pointer transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-offset-2",
                "font-medium",

                // variantes
                variant === "text" &&
                "px-7 py-1 h-[50px] rounded-4xl",

                variant === "icon" &&
                "flex items-center justify-center h-[50px] w-[50px] rounded-full",

                className
            )}
        >
            {children}
        </button>
    );
}