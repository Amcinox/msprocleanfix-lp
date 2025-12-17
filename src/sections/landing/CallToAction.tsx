"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Sparkles } from "lucide-react"
import AnimatedGradientBorder from "@/components/animated-gradient-border"
import { siteConfig } from "@/../config"

export default function CallToAction() {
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

    return (
        <section ref={sectionRef} className="py-20 md:py-32 relative bg-gradient-to-b from-white to-sky-50 dark:from-background dark:to-sky-950/20">
            {/* Background decorations */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-sky-200/40 rounded-full blur-2xl"></div>
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-sky-300/30 rounded-full blur-3xl"></div>

            {/* Animated gradient border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-40"></div>
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-40"></div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <AnimatedGradientBorder
                        containerClassName="rounded-3xl"
                        gradientClassName="opacity-70"
                        animationDuration={6}
                        fromColor="from-sky-400"
                        toColor="to-sky-600"
                    >
                        <div className="relative p-8 md:p-12 rounded-3xl overflow-hidden bg-white dark:bg-gray-900">
                            {/* Background glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-300/40 rounded-full filter blur-3xl opacity-40 animate-pulse"></div>
                            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-sky-200/40 rounded-full filter blur-3xl opacity-40 animate-pulse delay-700"></div>

                            <div className="relative text-center space-y-8">
                                <div className="inline-flex items-center justify-center mb-2">
                                    <Sparkles className="h-6 w-6 text-sky-500 mr-2" />
                                    <span className="text-sm font-medium text-sky-600 dark:text-sky-400">Book Your Service Today</span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
                                    Ready for a spotless clean?
                                </h2>
                                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                                    Experience the {siteConfig.business.name} difference. Our professional team is ready to transform
                                    your space with exceptional cleaning and maintenance services.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                    <Button
                                        size="lg"
                                        className="group relative bg-sky-500 hover:bg-sky-600 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/30 px-8 overflow-hidden text-white rounded-xl"
                                        asChild
                                    >
                                        <a href={siteConfig.cta.primary.href}>
                                            <span className="relative flex items-center">
                                                <span>{siteConfig.cta.primary.text}</span>
                                            </span>
                                        </a>
                                    </Button>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="border-sky-300 text-sky-700 hover:bg-sky-50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-900/30 rounded-xl"
                                        asChild
                                    >
                                        <a href={siteConfig.cta.secondary.href}>
                                            <Phone className="mr-2 h-4 w-4" />
                                            {siteConfig.cta.secondary.text}
                                        </a>
                                    </Button>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Available {siteConfig.contact.hours.weekday}
                                </p>
                            </div>
                        </div>
                    </AnimatedGradientBorder>
                </div>
            </div>
        </section>
    )
}

