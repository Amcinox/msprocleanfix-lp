"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Mail } from "lucide-react"
import AnimatedGradientBorder from "@/components/animated-gradient-border"

export default function Newsletter() {
    const [email, setEmail] = useState("")
    const [isValid, setIsValid] = useState(true)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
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

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return re.test(email)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (validateEmail(email)) {
            setIsValid(true)
            setIsSubmitted(true)
            // In a real app, you would submit to an API here
        } else {
            setIsValid(false)
        }
    }

    return (
        <section id="contact" ref={sectionRef} className="py-20 md:py-32 relative">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto">
                    <AnimatedGradientBorder
                        containerClassName="rounded-2xl"
                        gradientClassName="opacity-50"
                        animationDuration={8}
                        fromColor="from-primary"
                        toColor="to-primary/70"
                    >
                        <div className="relative p-8 md:p-12 rounded-2xl overflow-hidden">
                            {/* Background glow */}
                            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl opacity-20"></div>
                            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl opacity-20"></div>

                            <div className="relative text-center space-y-6">
                                <div className="inline-flex items-center justify-center p-2 bg-foreground/5 rounded-full mb-2">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>

                                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                                    Get Cleaning Tips & Special Offers
                                </h2>
                                <p className="text-muted-foreground">
                                    Subscribe to our newsletter for exclusive cleaning tips, seasonal offers, and updates on our services.
                                </p>

                                {isSubmitted ? (
                                    <div className="bg-gradient-to-r from-primary/20 to-primary/10 text-foreground p-6 rounded-lg border border-primary/30">
                                        <div className="flex flex-col items-center">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center mb-4">
                                                <Send className="h-5 w-5 text-primary-foreground" />
                                            </div>
                                            <p className="font-medium text-xl mb-2">Thank you for subscribing!</p>
                                            <p className="text-sm text-muted-foreground">We&apos;ve sent a confirmation email to your inbox.</p>
                                        </div>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                                        <div className="flex-1 relative">
                                            <div
                                                className={`absolute inset-0 rounded-md border-2 border-primary/50 opacity-0 scale-105 blur-sm transition-all duration-300 ${isFocused ? "opacity-100" : "opacity-0"
                                                    }`}
                                            ></div>
                                            <Input
                                                type="email"
                                                placeholder="Enter your email address"
                                                value={email}
                                                onChange={(e) => {
                                                    setEmail(e.target.value)
                                                    if (!isValid) setIsValid(true)
                                                }}
                                                onFocus={() => setIsFocused(true)}
                                                onBlur={() => setIsFocused(false)}
                                                className={`bg-foreground/5 border-foreground/10 focus:border-primary/50 h-12 pl-4 pr-4 transition-all duration-300 ${!isValid ? "border-destructive/50" : ""
                                                    }`}
                                                aria-invalid={!isValid}
                                                aria-describedby={!isValid ? "email-error" : undefined}
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            className="h-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 hover:shadow-[0_0_15px_rgba(var(--primary),0.5)] group text-primary-foreground"
                                        >
                                            <span>Subscribe</span>
                                            <Send className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Button>
                                    </form>
                                )}

                                {!isValid && (
                                    <p id="email-error" className="text-destructive text-sm mt-1 text-left">
                                        Please enter a valid email address
                                    </p>
                                )}

                                <p className="text-xs text-muted-foreground mt-4">We respect your privacy. Unsubscribe at any time.</p>
                            </div>
                        </div>
                    </AnimatedGradientBorder>
                </div>
            </div>
        </section>
    )
}

