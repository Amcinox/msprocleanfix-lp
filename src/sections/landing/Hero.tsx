"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Sparkles, CheckCircle2 } from "lucide-react"
import { siteConfig } from "@/../config"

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
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2 space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary animate-in slide-in-from-left duration-700">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-sm font-medium">Professional Cleaning & Fixing Services</span>
                        </div>

                        <div className="space-y-6 animate-in slide-in-from-left duration-700">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">Trusted Partner</span> for Cleaning & Home Maintenance
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                                Experience the difference with {siteConfig.business.name}. We provide top-quality cleaning and fixing services
                                for homes and businesses across Canada. Professional, reliable, and affordable.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 animate-in slide-in-from-left duration-700 delay-150">
                            {['100% Satisfaction Guaranteed', 'Eco-Friendly Products', 'Fully Insured'].map((item) => (
                                <div key={item} className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span className="text-muted-foreground">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-left duration-700 delay-300">
                            <Button
                                size="lg"
                                className="group bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] px-8 text-primary-foreground"
                                asChild
                            >
                                <a href={siteConfig.cta.primary.href}>
                                    <span>{siteConfig.cta.primary.text}</span>
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="border-border hover:border-primary hover:bg-primary/5 transition-all duration-300"
                                asChild
                            >
                                <a href={siteConfig.cta.secondary.href}>
                                    <Phone className="mr-2 h-4 w-4" />
                                    {siteConfig.cta.secondary.text}
                                </a>
                            </Button>
                        </div>

                        <p className="text-sm text-muted-foreground animate-in slide-in-from-left duration-700 delay-500">
                            📞 Call us now at <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`} className="text-primary hover:underline font-semibold">{siteConfig.contact.phone}</a>
                        </p>
                    </div>

                    <div className="md:w-1/2 animate-in slide-in-from-right duration-700 delay-150">
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 blur-3xl"></div>
                            <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=600&fit=crop"
                                    alt="Professional cleaning service in action"
                                    width={600}
                                    height={600}
                                    className="w-full h-full object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>

                                {/* Floating Stats */}
                                <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
                                    <div className="bg-background/90 backdrop-blur-sm rounded-lg p-3 text-center border border-border">
                                        <div className="text-2xl font-bold text-primary">500+</div>
                                        <div className="text-xs text-muted-foreground">Happy Clients</div>
                                    </div>
                                    <div className="bg-background/90 backdrop-blur-sm rounded-lg p-3 text-center border border-border">
                                        <div className="text-2xl font-bold text-primary">10+</div>
                                        <div className="text-xs text-muted-foreground">Years Experience</div>
                                    </div>
                                    <div className="bg-background/90 backdrop-blur-sm rounded-lg p-3 text-center border border-border">
                                        <div className="text-2xl font-bold text-primary">5.0</div>
                                        <div className="text-xs text-muted-foreground">Rating</div>
                                    </div>
                                </div>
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

