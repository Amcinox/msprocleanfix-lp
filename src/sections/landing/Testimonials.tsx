"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import AnimatedGradientBorder from "@/components/animated-gradient-border"

const testimonials = [
  {
    quote:
      "This platform has completely transformed how we build and deploy our products. The time-saving features alone have increased our team's productivity by 40%.",
    author: "Sarah Johnson",
    title: "CTO, TechStart Inc.",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    quote:
      "I've tried many similar solutions, but nothing comes close to the ease of use and powerful features this platform offers. It's been a game-changer for our business.",
    author: "Michael Chen",
    title: "Founder, GrowthLabs",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    quote:
      "The customer support is exceptional. Whenever we've had questions or issues, the team has been incredibly responsive and helpful. Highly recommended!",
    author: "Emily Rodriguez",
    title: "Product Manager, ScaleUp",
    avatar: "/placeholder.svg?height=80&width=80",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const nextTestimonial = () => {
    if (isAnimating) return

    setIsAnimating(true)
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))

    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevTestimonial = () => {
    if (isAnimating) return

    setIsAnimating(true)
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))

    setTimeout(() => setIsAnimating(false), 500)
  }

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
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
            Trusted by Innovators
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our customers have to say about their experience.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatedGradientBorder
            containerClassName="rounded-2xl"
            gradientClassName="opacity-50"
            className="p-0.5"
            fromColor="from-primary"
            toColor="to-primary/70"
          >
            <div
              className={`relative bg-gradient-to-br from-foreground/5 to-foreground/10 backdrop-blur-sm rounded-2xl p-8 md:p-10 transition-opacity duration-500 ${isAnimating ? "opacity-0" : "opacity-100"}`}
            >
              <div className="absolute top-2 left-2 bg-gradient-to-br from-primary to-primary/70 p-3 rounded-xl shadow-lg">
                <Quote className="h-6 w-6 text-primary-foreground" />
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/4 flex justify-center">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-primary/70 animate-pulse p-1"></div>
                    <div className="absolute inset-0.5 rounded-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/10 animate-pulse"></div>
                      <Image
                        src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                        alt={testimonials[currentIndex].author}
                        width={80}
                        height={80}
                        className="rounded-full object-cover w-full h-full relative z-10"
                      />
                    </div>
                  </div>
                </div>
                <div className="md:w-3/4 text-center md:text-left">
                  <blockquote className="text-lg md:text-xl text-foreground mb-6 italic">
                    &quot;{testimonials[currentIndex].quote}&quot;
                  </blockquote>
                  <div>
                    <p className="font-semibold text-foreground">{testimonials[currentIndex].author}</p>
                    <p className="text-primary text-sm">{testimonials[currentIndex].title}</p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/10 blur-xl"></div>
              <div className="absolute bottom-4 left-1/2 w-20 h-20 rounded-full bg-primary/10 blur-xl"></div>
            </div>
          </AnimatedGradientBorder>

          {/* Navigation Controls */}
          <div className="flex justify-center mt-8 gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              disabled={isAnimating}
              className="rounded-full border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (isAnimating || index === currentIndex) return
                    setIsAnimating(true)
                    setCurrentIndex(index)
                    setTimeout(() => setIsAnimating(false), 500)
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                    ? "bg-gradient-to-r from-primary to-primary/70 w-6"
                    : "bg-foreground/30 hover:bg-foreground/50"
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              disabled={isAnimating}
              className="rounded-full border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

