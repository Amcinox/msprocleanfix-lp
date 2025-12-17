import Hero from '@/sections/landing/Hero'
import Testimonials from '@/sections/landing/Testimonials'
import CallToAction from '@/sections/landing/CallToAction'
import CleaningPackages from '@/sections/landing/CleaningPackages'
import { Metadata } from 'next'
import { siteConfig } from '@/../config'

export const metadata: Metadata = {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    keywords: siteConfig.seo.keywords,
    openGraph: {
        title: siteConfig.seo.title,
        description: siteConfig.seo.description,
        type: 'website',
        images: [siteConfig.seo.ogImage],
    },
    twitter: {
        card: siteConfig.seo.twitterCard as 'summary_large_image',
        title: siteConfig.seo.title,
        description: siteConfig.seo.description,
        images: [siteConfig.seo.ogImage],
    },
}

export default function Home() {
    return (
        <>
            <Hero />
            <CleaningPackages />
            <Testimonials />
            <CallToAction />
        </>
    )
}

