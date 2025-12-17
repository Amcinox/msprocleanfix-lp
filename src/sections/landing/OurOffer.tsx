"use client"

import Image from "next/image"

export default function OurOffer() {
    return (
        <section id="our-offer" className="relative">
            {/* Content Section */}
            <div className="py-16 md:py-24 bg-white dark:bg-gray-900">
                <div className="container mx-auto px-4">
                    {/* Section Title */}
                    <div className="text-center mb-16">
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white max-w-3xl mx-auto leading-tight">
                            Find happiness in a clean home with our professional cleaning services
                        </h3>
                    </div>

                    {/* Alternating Image-Text Blocks */}
                    <div className="space-y-16 md:space-y-24">
                        {/* Block 1 - Image Left, Text Right */}
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                            <div className="w-full md:w-1/2">
                                <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                                    <Image
                                        src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&h=600&fit=crop"
                                        alt="Clean and cozy living room"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 text-center md:text-left">
                                <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed">
                                    Turtor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex.
                                    Suspendisse ac rhoncus nisl, eu tempor urna.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mt-4">
                                    Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia.
                                    Aliquam in elementum tellus.
                                </p>
                            </div>
                        </div>

                        {/* Block 2 - Text Left, Image Right */}
                        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
                            <div className="w-full md:w-1/2 text-center md:text-left">
                                <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed">
                                    Turtor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex.
                                    Suspendisse ac rhoncus nisl, eu tempor urna.
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mt-4">
                                    Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia.
                                    Aliquam in elementum tellus.
                                </p>
                            </div>
                            <div className="w-full md:w-1/2">
                                <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                                    <Image
                                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
                                        alt="Bright and clean modern interior"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
