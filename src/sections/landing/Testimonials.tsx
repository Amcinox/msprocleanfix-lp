"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import AnimatedGradientBorder from "@/components/animated-gradient-border"
import { siteConfig } from "@/../config"

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const testimonials = siteConfig.testimonials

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
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-32 relative bg-muted/30">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Hear from our satisfied customers who trust {siteConfig.business.name}
            for all their cleaning and maintenance needs.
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
              className={`relative bg-gradient-to-br from-background to-muted backdrop-blur-sm rounded-2xl p-8 md:p-10 transition-opacity duration-500 ${isAnimating ? "opacity-0" : "opacity-100"}`}
            >
              <div className="absolute top-2 left-2 bg-gradient-to-br from-primary to-primary/70 p-3 rounded-xl shadow-lg">
                <Quote className="h-6 w-6 text-primary-foreground" />
              </div>

              <div className="flex flex-col gap-8">
                <div className="text-center md:text-left pt-8">
                  <blockquote className="text-lg md:text-xl text-foreground mb-6 italic leading-relaxed">
                    &quot;{testimonials[currentIndex].text}&quot;
                  </blockquote>

                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>

                  <div>
                    <p className="font-semibold text-foreground text-lg">{testimonials[currentIndex].name}</p>
                    <p className="text-primary text-sm font-medium">{testimonials[currentIndex].location}</p>
                    <p className="text-muted-foreground text-sm mt-1">
                      Service: {testimonials[currentIndex].service}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/10 blur-xl"></div>
              <div className="absolute bottom-4 left-1/2 w-20 h-20 rounded-full bg-primary/10 blur-xl"></div>
            </div>
          </AnimatedGradientBorder>

          <div className="flex justify-center mt-8 gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              disabled={isAnimating}
              className="rounded-full border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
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
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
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
              className="rounded-full border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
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
