"use client"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react"
import { motion } from "framer-motion"
import { siteConfig } from "../../../config"

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        { platform: "Facebook", url: siteConfig.social.facebook, icon: <Facebook size={20} /> },
        { platform: "Instagram", url: siteConfig.social.instagram, icon: <Instagram size={20} /> },
        { platform: "Twitter", url: siteConfig.social.twitter, icon: <Twitter size={20} /> },
        { platform: "LinkedIn", url: siteConfig.social.linkedin, icon: <Linkedin size={20} /> },
    ].filter(link => link.url) // Only show links that are configured

    const quickLinks = [
        { label: "Home", url: "#home" },
        { label: "Services", url: "#services" },
        { label: "About Us", url: "#about" },
        { label: "Testimonials", url: "#testimonials" },
        { label: "Contact", url: "#contact" },
    ]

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
                            <Image
                                src={siteConfig.business.logo}
                                alt={siteConfig.business.name}
                                width={140}
                                height={50}
                                className="h-12 w-auto"
                            />
                        </Link>
                    </motion.div>

                    {socialLinks.length > 0 && (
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
                                        target="_blank"
                                        rel="noopener noreferrer"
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
                    )}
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
                        <h3 className="font-semibold text-foreground mb-4 text-lg">About Us</h3>
                        <p className="text-foreground/60 mb-6 max-w-md">
                            {siteConfig.business.description}
                        </p>

                        <div className="flex items-center space-x-2">
                            <motion.div
                                className="h-8 w-px bg-gradient-to-b from-primary to-primary/70"
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                            />
                            <p className="text-foreground/60 text-sm">Professional & Reliable</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-semibold text-foreground mb-4 text-lg">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((item, index) => (
                                <motion.li
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Link
                                        href={item.url}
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
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-semibold text-foreground mb-4 text-lg">Our Services</h3>
                        <ul className="space-y-3">
                            {siteConfig.services.slice(0, 5).map((service: any, index: number) => (
                                <motion.li
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Link
                                        href="#services"
                                        className="text-foreground/60 hover:text-foreground transition-colors duration-300"
                                    >
                                        {service.title}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-semibold text-foreground mb-4 text-lg">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-foreground/60">
                                <MapPin size={20} className="mt-0.5 flex-shrink-0" />
                                <span>{siteConfig.contact.address}</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={20} className="flex-shrink-0" />
                                <Link
                                    href={`tel:${siteConfig.contact.phone}`}
                                    className="text-foreground/60 hover:text-foreground transition-colors"
                                >
                                    {siteConfig.contact.phone}
                                </Link>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={20} className="flex-shrink-0" />
                                <Link
                                    href={`mailto:${siteConfig.contact.email}`}
                                    className="text-foreground/60 hover:text-foreground transition-colors"
                                >
                                    {siteConfig.contact.email}
                                </Link>
                            </li>
                            <li className="flex flex-col space-y-1 text-foreground/60">
                                <div className="flex items-center space-x-3">
                                    <Clock size={20} className="flex-shrink-0" />
                                    <span className="font-semibold">Business Hours</span>
                                </div>
                                <div className="ml-8 text-sm">
                                    <div>Mon-Fri: {siteConfig.contact.hours.weekday}</div>
                                    <div>Sat: {siteConfig.contact.hours.weekend}</div>
                                    <div>Sun: {siteConfig.contact.hours.sunday}</div>
                                </div>
                            </li>
                        </ul>
                    </motion.div>
                </div>

                {/* Bottom section with copyright */}
                <motion.div
                    className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                >
                    <p className="text-foreground/40 text-sm text-center md:text-left">
                        © {currentYear} {siteConfig.business.name}. All rights reserved.
                    </p>

                    <div className="flex items-center space-x-4 text-foreground/40 text-sm">
                        <span>🧹 Professional Cleaning Services</span>
                        <span className="hidden md:inline">•</span>
                        <span>🇨🇦 Serving Canada</span>
                    </div>
                </motion.div>
            </div>
        </motion.footer>
    )
}

