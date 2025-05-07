"use client"

import { type ReactNode, useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface BentoCardProps {
    children: ReactNode
    className?: string
    size?: "sm" | "md" | "lg"
    hoverEffect?: "glow" | "scale" | "border" | "none"
    delay?: number
}

export default function BentoCard({
    children,
    className,
    size = "md",
    hoverEffect = "glow",
    delay = 0,
}: BentoCardProps) {
    const [isVisible, setIsVisible] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const cardRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            setIsVisible(true)
                        }, delay)
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 },
        )

        if (cardRef.current) {
            observer.observe(cardRef.current)
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current)
            }
        }
    }, [delay])

    const sizeClasses = {
        sm: "",
        md: "md:col-span-2",
        lg: "md:col-span-2 md:row-span-2",
    }

    const getHoverClasses = () => {
        switch (hoverEffect) {
            case "glow":
                return "hover:shadow-[0_0_15px_rgba(var(--primary),0.2)] hover:bg-foreground/10"
            case "scale":
                return "hover:scale-[1.02]"
            case "border":
                return "hover:border-primary/50"
            default:
                return ""
        }
    }

    return (
        <div
            ref={cardRef}
            className={cn(
                "p-8 rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm transition-all duration-500 group",
                sizeClasses[size],
                getHoverClasses(),
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                className,
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Spotlight effect on hover */}
            {hoverEffect === "glow" && (
                <div
                    className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    style={{
                        background: isHovered
                            ? "radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(var(--primary), 0.15), transparent 40%)"
                            : "none",
                    }}
                    onMouseMove={(e) => {
                        if (!cardRef.current) return
                        const rect = cardRef.current.getBoundingClientRect()
                        const x = ((e.clientX - rect.left) / rect.width) * 100
                        const y = ((e.clientY - rect.top) / rect.height) * 100
                        e.currentTarget.style.setProperty("--x", `${x}%`)
                        e.currentTarget.style.setProperty("--y", `${y}%`)
                    }}
                />
            )}

            {children}
        </div>
    )
}

