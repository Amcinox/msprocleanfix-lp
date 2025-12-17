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
        <section id="contact" ref={sectionRef} className="py-20 md:py-32 relative bg-sky-100 dark:bg-sky-950/30">
            {/* Decorative elements */}
            <div className="absolute top-10 left-10 w-24 h-24 bg-sky-200/60 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-sky-300/40 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto">
                    <AnimatedGradientBorder
                        containerClassName="rounded-3xl"
                        gradientClassName="opacity-50"
                        animationDuration={8}
                        fromColor="from-sky-400"
                        toColor="to-sky-600"
                    >
                        <div className="relative p-8 md:p-12 rounded-3xl overflow-hidden bg-white dark:bg-gray-900">
                            {/* Background glow */}
                            <div className="absolute -top-24 -left-24 w-64 h-64 bg-sky-200/40 rounded-full filter blur-3xl opacity-30"></div>
                            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-sky-300/40 rounded-full filter blur-3xl opacity-30"></div>

                            <div className="relative text-center space-y-6">
                                <div className="inline-flex items-center justify-center p-3 bg-sky-100 dark:bg-sky-900/50 rounded-full mb-2">
                                    <Mail className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                                </div>

                                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-sky-800 dark:from-sky-400 dark:to-sky-600">
                                    Get Cleaning Tips & Special Offers
                                </h2>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Subscribe to our newsletter for exclusive cleaning tips, seasonal offers, and updates on our services.
                                </p>

                                {isSubmitted ? (
                                    <div className="bg-gradient-to-r from-sky-100 to-sky-50 dark:from-sky-900/50 dark:to-sky-800/30 text-gray-800 dark:text-white p-6 rounded-2xl border border-sky-200 dark:border-sky-700">
                                        <div className="flex flex-col items-center">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 flex items-center justify-center mb-4 shadow-lg shadow-sky-500/25">
                                                <Send className="h-5 w-5 text-white" />
                                            </div>
                                            <p className="font-medium text-xl mb-2">Thank you for subscribing!</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">We&apos;ve sent a confirmation email to your inbox.</p>
                                        </div>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                                        <div className="flex-1 relative">
                                            <div
                                                className={`absolute inset-0 rounded-xl border-2 border-sky-400/50 opacity-0 scale-105 blur-sm transition-all duration-300 ${isFocused ? "opacity-100" : "opacity-0"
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
                                                className={`bg-sky-50/50 dark:bg-gray-800 border-sky-200 dark:border-sky-800 focus:border-sky-400 dark:focus:border-sky-600 h-12 pl-4 pr-4 transition-all duration-300 rounded-xl ${!isValid ? "border-red-400" : ""
                                                    }`}
                                                aria-invalid={!isValid}
                                                aria-describedby={!isValid ? "email-error" : undefined}
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            className="h-12 bg-sky-500 hover:bg-sky-600 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/30 group text-white rounded-xl"
                                        >
                                            <span>Subscribe</span>
                                            <Send className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Button>
                                    </form>
                                )}

                                {!isValid && (
                                    <p id="email-error" className="text-red-500 text-sm mt-1 text-left">
                                        Please enter a valid email address
                                    </p>
                                )}

                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">We respect your privacy. Unsubscribe at any time.</p>
                            </div>
                        </div>
                    </AnimatedGradientBorder>
                </div>
            </div>
        </section>
    )
}

