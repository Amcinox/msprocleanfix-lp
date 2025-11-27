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
        <section id="services" className="py-20 md:py-32 relative">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="container relative z-10 mx-auto px-4">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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
                                className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50 animate-in fade-in slide-in-from-bottom-4"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                                            <IconComponent className="h-6 w-6 text-primary" />
                                        </div>
                                    </div>
                                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                        {service.title}
                                    </CardTitle>
                                    <CardDescription className="text-muted-foreground">
                                        {service.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {service.features.map((feature, featureIndex) => (
                                            <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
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
                <div className="bg-muted/50 rounded-2xl p-8 md:p-12 border border-border">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold mb-3">Serving Communities Across Canada</h3>
                        <p className="text-muted-foreground">
                            We proudly serve clients in major cities and surrounding areas throughout Canada
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {siteConfig.serviceAreas.map((area) => (
                            <div
                                key={area}
                                className="px-4 py-2 bg-background rounded-full border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors"
                            >
                                {area}
                            </div>
                        ))}
                    </div>
                    <div className="text-center">
                        <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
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
