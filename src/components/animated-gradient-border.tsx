"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AnimatedGradientBorderProps {
    children: ReactNode
    className?: string
    containerClassName?: string
    gradientClassName?: string
    animationDuration?: number
    fromColor?: string
    toColor?: string
}

export default function AnimatedGradientBorder({
    children,
    className,
    containerClassName,
    gradientClassName,
    animationDuration = 4,
    fromColor = "from-primary",
    toColor = "to-primary/70",
}: AnimatedGradientBorderProps) {
    return (
        <div className={cn("relative rounded-2xl p-[1px] overflow-hidden", containerClassName)}>
            <div
                className={cn(
                    "absolute inset-0 rounded-2xl z-0 bg-gradient-to-r opacity-70",
                    fromColor,
                    toColor,
                    gradientClassName,
                )}
                style={{
                    backgroundSize: "200% 100%",
                    animation: `gradient-x ${animationDuration}s linear infinite`,
                }}
            />
            <div className={cn("relative z-10 rounded-2xl bg-background", className)}>{children}</div>
        </div>
    )
}

