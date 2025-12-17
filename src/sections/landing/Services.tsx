"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Building2, Sofa, Wrench, Frame, Droplet, CheckCircle } from "lucide-react"
import { siteConfig } from "@/../config"
import { Button } from "@/components/ui/button"

// Map icon strings to components
const iconMap: Record<string, any> = {
    Home,
    Building2,
    Sofa,
    Wrench,
    Frame,
    Droplet
}

export default function Services() {
    return (
        <section id="services" className="py-20 md:py-32 relative bg-white dark:bg-background">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent opacity-50"></div>

            <div className="container relative z-10 mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-medium dark:bg-sky-900/50 dark:text-sky-300">
                        What We Offer
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">Our Services</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        From residential cleaning to commercial maintenance, we offer a comprehensive range of services
                        to keep your spaces spotless and well-maintained.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {siteConfig.services.map((service, index) => {
                        const IconComponent = iconMap[service.icon] || Home
                        return (
                            <Card
                                key={service.id}
                                className="group hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 border-sky-100 hover:border-sky-300 dark:border-sky-900 dark:hover:border-sky-700 bg-gradient-to-br from-white to-sky-50/50 dark:from-gray-900 dark:to-sky-950/30 animate-in fade-in slide-in-from-bottom-4 rounded-2xl"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 rounded-xl bg-sky-100 group-hover:bg-sky-200 dark:bg-sky-900/50 dark:group-hover:bg-sky-800/50 transition-colors duration-300">
                                            <IconComponent className="h-6 w-6 text-sky-600 dark:text-sky-400" />
                                        </div>
                                    </div>
                                    <CardTitle className="text-xl text-gray-800 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400 transition-colors">
                                        {service.title}
                                    </CardTitle>
                                    <CardDescription className="text-gray-600 dark:text-gray-400">
                                        {service.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {service.features.map((feature, featureIndex) => (
                                            <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                <CheckCircle className="h-4 w-4 text-sky-500 mt-0.5 flex-shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                {/* Service Areas */}
                <div className="bg-gradient-to-br from-sky-50 to-sky-100/50 dark:from-sky-950/50 dark:to-sky-900/30 rounded-3xl p-8 md:p-12 border border-sky-200/50 dark:border-sky-800/50">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Serving Communities Across Canada</h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            We proudly serve clients in major cities and surrounding areas throughout Canada
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {siteConfig.serviceAreas.map((area) => (
                            <div
                                key={area}
                                className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-sky-200 dark:border-sky-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors shadow-sm"
                            >
                                {area}
                            </div>
                        ))}
                    </div>
                    <div className="text-center">
                        <Button size="lg" className="bg-sky-500 text-white hover:bg-sky-600 shadow-lg shadow-sky-500/25 rounded-xl" asChild>
                            <a href={siteConfig.cta.primary.href}>
                                Book Your Service Today
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
