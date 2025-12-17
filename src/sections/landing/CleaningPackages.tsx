"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { siteConfig } from "@/../config"

interface PackageDetails {
    regularCleaning: {
        price: number
        features: string[]
    }
    deepCleaning: {
        price: number
        features: string[]
    }
}

const packagesData: Record<string, PackageDetails> = {
    "1 BEDROOM": {
        regularCleaning: {
            price: 89,
            features: [
                "Bedroom cleaning",
                "Bathroom cleaning",
                "Kitchen cleaning",
                "Living area dusting",
                "Floor vacuuming & mopping",
                "Trash removal"
            ]
        },
        deepCleaning: {
            price: 149,
            features: [
                "All Regular Cleaning services",
                "Inside cabinet cleaning",
                "Appliance deep clean",
                "Window cleaning (interior)",
                "Baseboard cleaning",
                "Light fixture dusting",
                "Detailed scrubbing"
            ]
        }
    },
    "2 BEDROOM": {
        regularCleaning: {
            price: 119,
            features: [
                "2 Bedrooms cleaning",
                "Bathroom cleaning",
                "Kitchen cleaning",
                "Living area dusting",
                "Floor vacuuming & mopping",
                "Trash removal"
            ]
        },
        deepCleaning: {
            price: 199,
            features: [
                "All Regular Cleaning services",
                "Inside cabinet cleaning",
                "Appliance deep clean",
                "Window cleaning (interior)",
                "Baseboard cleaning",
                "Light fixture dusting",
                "Detailed scrubbing"
            ]
        }
    },
    "3 BEDROOM": {
        regularCleaning: {
            price: 149,
            features: [
                "3 Bedrooms cleaning",
                "2 Bathroom cleaning",
                "Kitchen cleaning",
                "Living area dusting",
                "Floor vacuuming & mopping",
                "Trash removal"
            ]
        },
        deepCleaning: {
            price: 249,
            features: [
                "All Regular Cleaning services",
                "Inside cabinet cleaning",
                "Appliance deep clean",
                "Window cleaning (interior)",
                "Baseboard cleaning",
                "Light fixture dusting",
                "Detailed scrubbing"
            ]
        }
    },
    "4 BEDROOM": {
        regularCleaning: {
            price: 179,
            features: [
                "4 Bedrooms cleaning",
                "2-3 Bathroom cleaning",
                "Kitchen cleaning",
                "Living area dusting",
                "Floor vacuuming & mopping",
                "Trash removal"
            ]
        },
        deepCleaning: {
            price: 299,
            features: [
                "All Regular Cleaning services",
                "Inside cabinet cleaning",
                "Appliance deep clean",
                "Window cleaning (interior)",
                "Baseboard cleaning",
                "Light fixture dusting",
                "Detailed scrubbing"
            ]
        }
    }
}

const bedroomOptions = ["1 BEDROOM", "2 BEDROOM", "3 BEDROOM", "4 BEDROOM"]

export default function CleaningPackages() {
    const [selectedBedroom, setSelectedBedroom] = useState("2 BEDROOM")

    const currentPackage = packagesData[selectedBedroom]

    return (
        <section id="packages" className="py-16 md:py-24 bg-sky-100 dark:bg-sky-950/30">
            <div className="container mx-auto px-4">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white uppercase tracking-wide">
                        Residential Cleaning Package
                    </h2>
                </div>

                {/* Bedroom Tabs */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
                    {bedroomOptions.map((option) => (
                        <button
                            key={option}
                            onClick={() => setSelectedBedroom(option)}
                            className={`px-4 md:px-6 py-3 text-sm md:text-base font-medium transition-all duration-300 rounded-lg ${selectedBedroom === option
                                ? "bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-md"
                                : "bg-transparent text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-800/50"
                                }`}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                    {/* Regular Cleaning Card */}
                    <div className="bg-sky-200/60 dark:bg-sky-900/40 rounded-3xl p-6 md:p-8 flex flex-col">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white uppercase mb-6 text-center">
                            Regular Cleaning
                        </h3>

                        <div className="text-center mb-6">
                            <span className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white">
                                ${currentPackage.regularCleaning.price}
                            </span>
                            <span className="text-gray-600 dark:text-gray-300 ml-2">/visit</span>
                        </div>

                        <ul className="space-y-3 mb-8 flex-grow">
                            {currentPackage.regularCleaning.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700 dark:text-gray-200">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            size="lg"
                            className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl"
                            asChild
                        >
                            <a href={siteConfig.cta.primary.href}>
                                Book Now
                            </a>
                        </Button>
                    </div>

                    {/* Deep Cleaning Card */}
                    <div className="bg-sky-200/60 dark:bg-sky-900/40 rounded-3xl p-6 md:p-8 flex flex-col">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white uppercase mb-6 text-center">
                            Deep Cleaning
                        </h3>

                        <div className="text-center mb-6">
                            <span className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white">
                                ${currentPackage.deepCleaning.price}
                            </span>
                            <span className="text-gray-600 dark:text-gray-300 ml-2">/visit</span>
                        </div>

                        <ul className="space-y-3 mb-8 flex-grow">
                            {currentPackage.deepCleaning.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700 dark:text-gray-200">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            size="lg"
                            className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl"
                            asChild
                        >
                            <a href={siteConfig.cta.primary.href}>
                                Book Now
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Additional Note */}
                <p className="text-center text-gray-600 dark:text-gray-400 mt-8 text-sm">
                    * Prices may vary based on property condition. Contact us for a custom quote.
                </p>
            </div>
        </section>
    )
}
