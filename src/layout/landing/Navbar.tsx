"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { ModeToggle } from "@/layout/ThemeToggle/theme-toggle"
import { useWebsiteConfig } from "@/features/website/hooks"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const { data: websiteConfig } = useWebsiteConfig()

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

    // Use config navigation or empty array as fallback
    const headerNavigation = websiteConfig?.navigation?.headerNavigation?.sort((a, b) => a.order - b.order) || []
    const logoTitle = websiteConfig?.general?.logo?.title || "Next"
    const logoImageUrl = websiteConfig?.general?.logo?.imageUrl || null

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
                        className="flex items-center space-x-2"
                    >
                        {logoImageUrl ? (
                            <Image
                                src={logoImageUrl}
                                alt={logoTitle}
                                width={120}
                                height={32}
                                className="h-8 w-auto"
                                priority
                            />
                        ) : (
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
                                {logoTitle}
                            </span>
                        )}
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center justify-center space-x-1">
                        {headerNavigation.map((item) => (
                            <Link
                                key={item.label}
                                href={item.url}
                                target={item.target}
                                className="relative px-4 py-2 text-sm font-medium text-foreground/80 transition-colors duration-300 hover:text-foreground group"
                            >
                                {item.label}
                                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary to-primary/70 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Theme Toggle */}
                    <div className="hidden md:flex items-center space-x-4">
                        <ModeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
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
                <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border animate-in slide-in-from-top duration-300">
                    <div className="container mx-auto px-4 py-6 flex flex-col space-y-6">
                        {headerNavigation.map((item) => (
                            <Link
                                key={item.label}
                                href={item.url}
                                target={item.target}
                                className="text-foreground/80 hover:text-foreground py-2 transition-colors duration-300 border-b border-border pb-2"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    )
}

