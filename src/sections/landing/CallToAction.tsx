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
        <section ref={sectionRef} className="py-20 md:py-32 relative">
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Animated gradient border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <AnimatedGradientBorder
                        containerClassName="rounded-2xl"
                        gradientClassName="opacity-70"
                        animationDuration={6}
                        fromColor="from-primary"
                        toColor="to-primary/70"
                    >
                        <div className="relative p-8 md:p-12 rounded-2xl overflow-hidden bg-background">
                            {/* Background glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/30 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/30 rounded-full filter blur-3xl opacity-30 animate-pulse delay-700"></div>

                            <div className="relative text-center space-y-8">
                                <div className="inline-flex items-center justify-center mb-2">
                                    <Sparkles className="h-6 w-6 text-primary mr-2" />
                                    <span className="text-sm font-medium text-primary">Book Your Service Today</span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold">
                                    Ready for a spotless clean?
                                </h2>
                                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                    Experience the {siteConfig.business.name} difference. Our professional team is ready to transform
                                    your space with exceptional cleaning and maintenance services.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                    <Button
                                        size="lg"
                                        className="group relative bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] px-8 overflow-hidden"
                                        asChild
                                    >
                                        <a href={siteConfig.cta.primary.href}>
                                            <span className="relative flex items-center text-primary-foreground">
                                                <span>{siteConfig.cta.primary.text}</span>
                                            </span>
                                        </a>
                                    </Button>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="border-primary hover:bg-primary/10"
                                        asChild
                                    >
                                        <a href={siteConfig.cta.secondary.href}>
                                            <Phone className="mr-2 h-4 w-4" />
                                            {siteConfig.cta.secondary.text}
                                        </a>
                                    </Button>
                                </div>
                                <p className="text-sm text-muted-foreground">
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

