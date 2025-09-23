"use client"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react"
import { motion } from "framer-motion"
import { useWebsiteConfig } from "@/features/website/hooks"

export default function Footer() {
    const currentYear = new Date().getFullYear()
    const { data: websiteConfig } = useWebsiteConfig()

    // Social links from config or empty array
    const socialPlatforms = websiteConfig?.social?.platforms || []
    const socialLinks = socialPlatforms.map(social => ({
        platform: social.platform,
        url: social.url,
        icon: getIconForPlatform(social.platform)
    }))

    // Footer navigation from config or empty array
    const footerNavigation = websiteConfig?.navigation?.footerNavigation?.sort((a, b) => a.order - b.order) || []

    // Company info from config
    const companyName = websiteConfig?.general?.name || "Next"
    const logoTitle = websiteConfig?.general?.logo?.title || "Next"
    const description = websiteConfig?.general?.description || "Building the tools developers love. Our platform helps you build, deploy, and scale your applications with ease."

    function getIconForPlatform(platform: string) {
        switch (platform.toLowerCase()) {
            case 'facebook': return <Facebook className="h-5 w-5" />
            case 'twitter': return <Twitter className="h-5 w-5" />
            case 'instagram': return <Instagram className="h-5 w-5" />
            case 'linkedin': return <Linkedin className="h-5 w-5" />
            case 'github': return <Github className="h-5 w-5" />
            default: return <div className="h-5 w-5 bg-foreground/20 rounded" />
        }
    }

    return (
        <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-background/80 backdrop-blur-sm border-t border-border"
        >
            <div className="container mx-auto px-4 py-16">
                {/* Top section with logo and social links */}
                <div className="flex flex-col items-center justify-between gap-8 md:flex-row mb-12">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <Link href="/" className="flex items-center space-x-2">
                            {websiteConfig?.general?.logo?.imageUrl ? (
                                <div className="flex items-center space-x-2">
                                    <Image
                                        src={websiteConfig.general.logo.imageUrl}
                                        alt={logoTitle}
                                        width={40}
                                        height={40}
                                        className="h-10 w-auto"
                                        priority
                                    />
                                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
                                        {logoTitle}
                                    </span>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-2">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center relative overflow-hidden group">
                                        <motion.span
                                            className="text-primary-foreground font-bold text-xl relative z-10"
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {logoTitle.charAt(0).toUpperCase()}
                                        </motion.span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
                                        {logoTitle}
                                    </span>
                                </div>
                            )}
                        </Link>
                    </motion.div>

                    <div className="flex space-x-4">
                        {socialLinks.map((social, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.1, y: -2 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <Link
                                    href={social.url}
                                    aria-label={social.platform}
                                    className="h-10 w-10 flex items-center justify-center rounded-full bg-foreground/5 text-foreground/60 hover:bg-foreground/10 hover:text-foreground transition-all duration-300 hover:shadow-[0_0_15px_rgba(var(--primary),0.4)] relative overflow-hidden group"
                                >
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                        initial={false}
                                    />
                                    <motion.div
                                        className="relative z-10"
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {social.icon}
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Main footer content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-8 border-t border-b border-border">
                    <motion.div
                        className="col-span-1 md:col-span-1"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-semibold text-foreground mb-4 text-lg">About</h3>
                        <p className="text-foreground/60 mb-6 max-w-md">
                            {description}
                        </p>

                        <div className="flex items-center space-x-2">
                            <motion.div
                                className="h-8 w-px bg-gradient-to-b from-primary to-primary/70"
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                            />
                            <p className="text-foreground/60 text-sm">Crafted with passion</p>
                        </div>
                    </motion.div>

                    {footerNavigation.length > 0 && (
                        // Use config navigation
                        <div className="col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h3 className="font-semibold text-foreground mb-4 text-lg">Navigation</h3>
                                <ul className="space-y-3">
                                    {footerNavigation.map((item, index) => (
                                        <motion.li
                                            key={index}
                                            whileHover={{ x: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <Link
                                                href={item.url}
                                                target={item.target}
                                                className="text-foreground/60 hover:text-foreground transition-colors duration-300 hover:underline decoration-primary underline-offset-4 relative group"
                                            >
                                                {item.label}
                                                <motion.span
                                                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                                                    initial={false}
                                                />
                                            </Link>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>

                {/* Bottom section with copyright */}
                <motion.div
                    className="pt-8 flex flex-col md:flex-row items-center justify-between"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                >
                    <p className="text-foreground/40 text-sm mb-4 md:mb-0">© {currentYear} {companyName}. All rights reserved.</p>

                    <motion.div
                        className="flex items-center space-x-2"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <Image
                            src="/placeholder.svg?height=24&width=24"
                            alt="Verified by"
                            width={24}
                            height={24}
                            className="opacity-50"
                        />
                        <p className="text-foreground/40 text-sm">ISO 27001 Certified</p>
                    </motion.div>
                </motion.div>
            </div>
        </motion.footer>
    )
}

