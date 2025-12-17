"use client"

import { useRef, useEffect } from "react"
import { Award, Leaf, ShieldCheck, Calendar, DollarSign, Shield } from "lucide-react"
import BentoCard from "@/components/bento-card"
import { siteConfig } from "@/../config"

// Map icon strings to components
const iconMap: Record<string, any> = {
    Award,
    Leaf,
    ShieldCheck,
    Calendar,
    DollarSign,
    Shield
}

export default function Features() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && sectionRef.current) {
                        sectionRef.current.classList.add("animate-in", "fade-in", "duration-1000")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 },
        )

        const currentRef = sectionRef.current
        if (currentRef) {
            observer.observe(currentRef)
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef)
            }
        }
    }, [])

    // Map features with grid positions
    const features = siteConfig.features.map((feature, index) => {
        const IconComponent = iconMap[feature.icon] || Award
        const positions = [
            { gridColumn: "1 / span 2", gridRow: "1 / span 2", size: "lg" },
            { gridColumn: "3 / span 1", gridRow: "1 / span 1", size: "sm" },
            { gridColumn: "3 / span 1", gridRow: "2 / span 1", size: "md" },
            { gridColumn: "1 / span 1", gridRow: "3 / span 1", size: "md" },
            { gridColumn: "2 / span 1", gridRow: "3 / span 1", size: "sm" },
            { gridColumn: "3 / span 1", gridRow: "3 / span 1", size: "md" },
        ]
        const position = positions[index] || positions[0]

        return {
            icon: <IconComponent className="h-8 w-8 text-sky-600 dark:text-sky-400" />,
            title: feature.title,
            description: feature.description,
            size: position.size,
            hoverEffect: ["glow", "border", "scale"][index % 3] as "glow" | "border" | "scale",
            position: { gridColumn: position.gridColumn, gridRow: position.gridRow },
        }
    })

    return (
        <section id="features" ref={sectionRef} className="py-20 md:py-32 relative bg-gradient-to-b from-sky-50 to-white dark:from-sky-950/30 dark:to-background">
            {/* Background elements */}
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-sky-300/30 rounded-full filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-sky-200/30 rounded-full filter blur-3xl opacity-30"></div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="text-center mb-16 space-y-4">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-medium dark:bg-sky-900/50 dark:text-sky-300">
                        Why Us
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-sky-800 dark:from-sky-400 dark:to-sky-600">
                        Why Choose MsProCleanFix?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        We&apos;re committed to providing exceptional cleaning and maintenance services that exceed your expectations.
                        Here&apos;s what sets us apart from the competition.
                    </p>
                </div>

                {/* Desktop Bento Grid Layout */}
                <div className="hidden md:grid grid-cols-3 gap-6 auto-rows-auto">
                    {features.map((feature, index) => (
                        <div key={index} className="relative" style={feature.position}>
                            <BentoCard
                                size={feature.size as "sm" | "md" | "lg"}
                                hoverEffect={feature.hoverEffect}
                                delay={index * 100}
                                className="h-full bg-white/80 dark:bg-gray-900/80 border-sky-100 dark:border-sky-900 hover:border-sky-300 dark:hover:border-sky-700 hover:shadow-xl hover:shadow-sky-500/10"
                            >
                                <div className="flex flex-col h-full">
                                    <div className="mb-4 p-3 rounded-xl bg-sky-100 dark:bg-sky-900/50 w-fit group-hover:bg-sky-200 dark:group-hover:bg-sky-800/50 transition-colors duration-300">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                                        {feature.description}
                                    </p>

                                    {/* Additional content for first large card */}
                                    {feature.size === "lg" && index === 0 && (
                                        <div className="mt-6 pt-6 border-t border-sky-100 dark:border-sky-800">
                                            <ul className="space-y-2">
                                                <li className="flex items-center text-gray-600 dark:text-gray-300">
                                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                                                    Background-checked professionals
                                                </li>
                                                <li className="flex items-center text-gray-600 dark:text-gray-300">
                                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                                                    Advanced cleaning equipment
                                                </li>
                                                <li className="flex items-center text-gray-600 dark:text-gray-300">
                                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                                                    Customized cleaning plans
                                                </li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </BentoCard>
                        </div>
                    ))}
                </div>

                {/* Mobile Layout */}
                <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <BentoCard
                            key={index}
                            hoverEffect={feature.hoverEffect}
                            delay={index * 100}
                            className="bg-white/80 dark:bg-gray-900/80 border-sky-100 dark:border-sky-900 hover:border-sky-300 dark:hover:border-sky-700"
                        >
                            <div className="mb-4 p-3 rounded-xl bg-sky-100 dark:bg-sky-900/50 w-fit group-hover:bg-sky-200 dark:group-hover:bg-sky-800/50 transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors duration-300">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                                {feature.description}
                            </p>

                            {/* Show additional content only for first feature on mobile */}
                            {index === 0 && (
                                <div className="mt-6 pt-6 border-t border-sky-100 dark:border-sky-800">
                                    <ul className="space-y-2">
                                        <li className="flex items-center text-gray-600 dark:text-gray-300">
                                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                                            Background-checked professionals
                                        </li>
                                        <li className="flex items-center text-gray-600 dark:text-gray-300">
                                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                                            Advanced cleaning equipment
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </BentoCard>
                    ))}
                </div>
            </div>
        </section>
    )
}

