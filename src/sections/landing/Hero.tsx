"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"
import { siteConfig } from "@/../config"

const carouselSlides = [
    {
        id: 1,
        title: "Professional Cleaning Services",
        subtitle: "Your Trusted Partner",
        description: "Experience spotless spaces with our expert cleaning team. We bring sparkle to your home and office.",
        image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1200&h=800&fit=crop",
        cta: "Get Free Quote",
    },
    {
        id: 2,
        title: "Residential Cleaning",
        subtitle: "Home Sweet Clean Home",
        description: "Deep cleaning for your home including kitchens, bathrooms, living areas, and bedrooms.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
        cta: "Book Now",
    },
    {
        id: 3,
        title: "Commercial Cleaning",
        subtitle: "Professional Office Care",
        description: "Professional cleaning services for offices, retail spaces, and commercial buildings.",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=800&fit=crop",
        cta: "Get Quote",
    },
    {
        id: 4,
        title: "Deep Cleaning",
        subtitle: "Thorough & Detailed",
        description: "Thorough cleaning that reaches every corner, perfect for move-ins or seasonal refreshes.",
        image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=1200&h=800&fit=crop",
        cta: "Schedule Now",
    },
]

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const touchStartX = useRef<number | null>(null)
    const touchEndX = useRef<number | null>(null)
    const minSwipeDistance = 50

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1))
    }, [])

    const prevSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1))
    }, [])

    // Touch handlers for swipe support
    const onTouchStart = (e: React.TouchEvent) => {
        touchEndX.current = null
        touchStartX.current = e.targetTouches[0].clientX
    }

    const onTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.targetTouches[0].clientX
    }

    const onTouchEnd = () => {
        if (!touchStartX.current || !touchEndX.current) return

        const distance = touchStartX.current - touchEndX.current
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (isLeftSwipe) {
            nextSlide()
        } else if (isRightSwipe) {
            prevSlide()
        }

        // Reset values
        touchStartX.current = null
        touchEndX.current = null
    }

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide()
        }, 5000)

        return () => clearInterval(interval)
    }, [nextSlide])

    return (
        <section
            className="relative h-[100svh] min-h-[500px] max-h-[900px] overflow-hidden touch-pan-y"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {/* Carousel Slides */}
            {carouselSlides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className="object-cover"
                            priority={index === 0}
                            sizes="100vw"
                        />
                        {/* Overlay - adjusted for mobile readability */}
                        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-sky-900/95 via-sky-800/80 to-sky-900/60 dark:from-gray-950/98 dark:via-gray-900/90 dark:to-gray-950/70" />
                    </div>

                    {/* Content */}
                    <div className="relative h-full flex items-center">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                            <div
                                className={`max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 transition-all duration-700 delay-200 ${index === currentSlide
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                    }`}
                            >
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                                    <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-sky-400" />
                                    <span className="text-xs sm:text-sm font-medium text-white">{slide.subtitle}</span>
                                </div>

                                {/* Title */}
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                    {slide.title}
                                </h1>

                                {/* Description */}
                                <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-md lg:max-w-xl leading-relaxed">
                                    {slide.description}
                                </p>

                                {/* CTA Buttons */}
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                                    <Button
                                        size="lg"
                                        className="bg-sky-500 hover:bg-sky-400 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl shadow-lg shadow-sky-500/30 hover:shadow-sky-400/40 transition-all w-full sm:w-auto"
                                        asChild
                                    >
                                        <a href={siteConfig.cta.primary.href}>
                                            {slide.cta}
                                        </a>
                                    </Button>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl backdrop-blur-sm w-full sm:w-auto"
                                        asChild
                                    >
                                        <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
                                            Call Us
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Dot Indicators */}
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
                {carouselSlides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`transition-all duration-300 rounded-full ${index === currentSlide
                            ? "w-8 sm:w-10 h-2 sm:h-3 bg-sky-500"
                            : "w-2 sm:w-3 h-2 sm:h-3 bg-white/40 hover:bg-white/60"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Bottom Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-32 bg-gradient-to-t from-white dark:from-gray-900 to-transparent z-10 pointer-events-none" />
        </section>
    )
}

