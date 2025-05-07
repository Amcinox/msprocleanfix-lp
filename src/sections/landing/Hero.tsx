"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
    const backgroundRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!backgroundRef.current) return

            const { clientX, clientY } = e
            const x = Math.round((clientX / window.innerWidth) * 100)
            const y = Math.round((clientY / window.innerHeight) * 100)

            backgroundRef.current.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(var(--primary), 0.1) 0%, rgba(0, 0, 0, 0) 50%)`
        }

        window.addEventListener("mousemove", handleMouseMove)
        return () => window.removeEventListener("mousemove", handleMouseMove)
    }, [])

    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
            {/* Animated background */}
            <div ref={backgroundRef} className="absolute inset-0 z-0 opacity-60"></div>

            {/* Grid pattern */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 md:pr-12 mb-12 md:mb-0 space-y-8">
                        <div className="space-y-4 animate-in slide-in-from-left duration-700">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                                Build Stunning Web Experiences
                            </h1>
                            <p className="text-lg md:text-xl text-foreground/70 max-w-lg">
                                Create beautiful, responsive, and high-performance websites with our modern framework. Designed for
                                developers who demand excellence.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-left duration-700 delay-300">
                            <Button
                                size="lg"
                                className="group bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] px-8 text-primary-foreground"
                            >
                                <span>Get Started</span>
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="border-border hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300"
                            >
                                View Demo
                            </Button>
                        </div>
                    </div>
                    <div className="md:w-1/2 animate-in slide-in-from-right duration-700 delay-150">
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 blur-3xl"></div>
                            <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl">
                                <Image
                                    src="/placeholder.svg?height=600&width=600"
                                    alt="Product illustration"
                                    width={600}
                                    height={600}
                                    className="w-full h-full object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Gradient orbs */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/30 rounded-full filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/30 rounded-full filter blur-3xl opacity-20"></div>
        </section>
    )
}

