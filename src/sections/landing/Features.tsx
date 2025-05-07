"use client"

import { useRef, useEffect } from "react"
import { Zap, Shield, BarChart, Layers, Globe, Clock } from "lucide-react"
import BentoCard from "@/components/bento-card"

// Define feature data with explicit grid positioning
const features = [
    {
        icon: <Zap className="h-8 w-8 text-primary" />,
        title: "Lightning Fast",
        description: "Our platform is optimized for speed, ensuring your users have a seamless experience.",
        size: "lg", // large card (spans 2 columns and 2 rows)
        hoverEffect: "glow",
        position: { gridColumn: "1 / span 2", gridRow: "1 / span 2" },
    },
    {
        icon: <Shield className="h-8 w-8 text-primary" />,
        title: "Secure by Default",
        description: "Enterprise-grade security built in from the ground up to protect your data.",
        size: "sm", // small card (spans 1 column and 1 row)
        hoverEffect: "border",
        position: { gridColumn: "3 / span 1", gridRow: "1 / span 1" },
    },
    {
        icon: <BarChart className="h-8 w-8 text-primary" />,
        title: "Detailed Analytics",
        description: "Gain insights into your users and make data-driven decisions with our analytics.",
        size: "md", // medium card (spans 2 columns and 1 row)
        hoverEffect: "scale",
        position: { gridColumn: "3 / span 1", gridRow: "2 / span 1" },
    },
    {
        icon: <Layers className="h-8 w-8 text-primary" />,
        title: "Scalable Architecture",
        description: "Built to scale with your business, from startup to enterprise.",
        size: "md", // medium card (spans 2 columns and 1 row)
        hoverEffect: "glow",
        position: { gridColumn: "1 / span 1", gridRow: "3 / span 1" },
    },
    {
        icon: <Globe className="h-8 w-8 text-primary" />,
        title: "Global CDN",
        description: "Content delivery network ensures fast loading times worldwide.",
        size: "sm", // small card (spans 1 column and 1 row)
        hoverEffect: "scale",
        position: { gridColumn: "2 / span 1", gridRow: "3 / span 1" },
    },
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Time-Saving Tools",
        description: "Automate repetitive tasks and focus on building your core product.",
        size: "md", // medium card (spans 2 columns and 1 row)
        hoverEffect: "border",
        position: { gridColumn: "3 / span 1", gridRow: "3 / span 1" },
    },
]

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

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current)
            }
        }
    }, [])

    return (
        <section id="features" ref={sectionRef} className="py-20 md:py-32 relative">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl opacity-20"></div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
                        Explore the Features
                    </h2>
                    <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                        Our platform is packed with powerful features designed to help you build, launch, and grow your project.
                    </p>
                </div>

                {/* Desktop Bento Grid Layout - Intentionally designed grid */}
                <div className="hidden md:grid grid-cols-3 gap-6 auto-rows-auto">
                    {features.map((feature, index) => (
                        <div key={index} className="relative" style={feature.position}>
                            <BentoCard
                                size={feature.size as "sm" | "md" | "lg"}
                                hoverEffect={feature.hoverEffect as "glow" | "scale" | "border" | "none"}
                                delay={index * 100}
                                className="h-full"
                            >
                                <div className="flex flex-col h-full">
                                    <div className="mb-4 p-3 rounded-xl bg-foreground/5 w-fit group-hover:bg-foreground/10 transition-colors duration-300">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-foreground/70 group-hover:text-foreground/90 transition-colors duration-300">
                                        {feature.description}
                                    </p>

                                    {/* Additional content for larger cards */}
                                    {feature.size === "lg" && (
                                        <div className="mt-6 pt-6 border-t border-foreground/10">
                                            <ul className="space-y-2">
                                                <li className="flex items-center text-foreground/70">
                                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></span>
                                                    Advanced configuration options
                                                </li>
                                                <li className="flex items-center text-foreground/70">
                                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></span>
                                                    Seamless third-party integrations
                                                </li>
                                                <li className="flex items-center text-foreground/70">
                                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></span>
                                                    Comprehensive documentation
                                                </li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </BentoCard>
                        </div>
                    ))}
                </div>

                {/* Mobile Layout - Simplified but still visually balanced */}
                <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <BentoCard
                            key={index}
                            hoverEffect={feature.hoverEffect as "glow" | "scale" | "border" | "none"}
                            delay={index * 100}
                        >
                            <div className="mb-4 p-3 rounded-xl bg-foreground/5 w-fit group-hover:bg-foreground/10 transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                                {feature.title}
                            </h3>
                            <p className="text-foreground/70 group-hover:text-foreground/90 transition-colors duration-300">
                                {feature.description}
                            </p>

                            {/* Show additional content only for the first feature on mobile */}
                            {index === 0 && (
                                <div className="mt-6 pt-6 border-t border-foreground/10">
                                    <ul className="space-y-2">
                                        <li className="flex items-center text-foreground/70">
                                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></span>
                                            Advanced configuration options
                                        </li>
                                        <li className="flex items-center text-foreground/70">
                                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"></span>
                                            Seamless third-party integrations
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

