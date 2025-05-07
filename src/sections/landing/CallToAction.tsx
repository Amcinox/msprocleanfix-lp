"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import AnimatedGradientBorder from "@/components/animated-gradient-border"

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
                        <div className="relative p-8 md:p-12 rounded-2xl overflow-hidden">
                            {/* Background glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/30 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/30 rounded-full filter blur-3xl opacity-30 animate-pulse delay-700"></div>

                            <div className="relative text-center space-y-8">
                                <div className="inline-flex items-center justify-center mb-2">
                                    <Sparkles className="h-6 w-6 text-primary mr-2" />
                                    <span className="text-sm font-medium text-primary">Premium Experience</span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                                    Ready to accelerate your development?
                                </h2>
                                <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                                    Join thousands of developers and companies who are building faster and more efficiently with our
                                    platform.
                                </p>
                                <div className="pt-4">
                                    <Button
                                        size="lg"
                                        className="group relative bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] px-8 overflow-hidden"
                                    >
                                        {/* Button background animation */}
                                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/90 to-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></span>

                                        {/* Button content */}
                                        <span className="relative flex items-center text-primary-foreground">
                                            <span>Sign Up Now</span>
                                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </span>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </AnimatedGradientBorder>
                </div>
            </div>
        </section>
    )
}

