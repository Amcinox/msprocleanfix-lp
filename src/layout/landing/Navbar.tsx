"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import { ModeToggle } from "@/layout/ThemeToggle/theme-toggle"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/../config"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Services", href: "#services" },
        { label: "About", href: "#features" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Contact", href: "#contact" },
    ]

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled ? "bg-background/60 backdrop-blur-lg border-b border-border py-3" : "bg-transparent py-5",
            )}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center space-x-3"
                    >
                        <Image
                            src={siteConfig.business.logo}
                            alt={siteConfig.business.name}
                            width={200}
                            height={200}
                            className="h-18 w-auto"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center justify-center space-x-1">
                        {navLinks.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="relative px-4 py-2 text-sm font-medium text-foreground/80 transition-colors duration-300 hover:text-foreground group"
                            >
                                {item.label}
                                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary to-primary/70 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <Button variant="outline" size="sm" asChild>
                            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
                                <Phone className="h-4 w-4 mr-2" />
                                Call Now
                            </a>
                        </Button>
                        <ModeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center space-x-4">
                        <ModeToggle />
                        <button
                            className="text-foreground/80 hover:text-foreground transition-colors duration-300"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-background/95 backdrop-blur-lg border-t border-border animate-in slide-in-from-top duration-300">
                    <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
                        {navLinks.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="text-foreground/80 hover:text-foreground py-2 transition-colors duration-300 border-b border-border pb-2"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Button variant="default" size="sm" className="w-full" asChild>
                            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
                                <Phone className="h-4 w-4 mr-2" />
                                Call Now
                            </a>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    )
}

