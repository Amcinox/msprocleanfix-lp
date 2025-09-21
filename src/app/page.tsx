import Hero from '@/sections/landing/Hero'
import Features from '@/sections/landing/Features'
import Testimonials from '@/sections/landing/Testimonials'
import CallToAction from '@/sections/landing/CallToAction'
import Newsletter from '@/sections/landing/Newsletter'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Next.js Template - Modern Dashboard & Landing Page',
    description: 'A powerful Next.js template featuring a modern dashboard, landing page, and essential features for building scalable web applications.',
    openGraph: {
        title: 'Next.js Template - Modern Dashboard & Landing Page',
        description: 'A powerful Next.js template featuring a modern dashboard, landing page, and essential features for building scalable web applications.',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Next.js Template - Modern Dashboard & Landing Page',
        description: 'A powerful Next.js template featuring a modern dashboard, landing page, and essential features for building scalable web applications.',
    },
    keywords: ['Next.js', 'React', 'Dashboard', 'Template', 'Web Development', 'Modern UI', 'TypeScript'],
}

export default function Home() {
    return (
        <>
            <Hero />
            <Features />
            <Testimonials />
            <CallToAction />
            <Newsletter />
        </>
    )
}

