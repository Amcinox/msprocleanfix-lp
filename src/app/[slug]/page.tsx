'use client'

import { usePageBySlug } from '@/features/pages/hooks'
import { notFound } from 'next/navigation'
import { use } from 'react'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

export default function DynamicPage({ params }: PageProps) {
    const { slug } = use(params)
    const { data: page, isLoading, error } = usePageBySlug(slug)

    if (isLoading) return <div>Loading page...</div>
    if (error) return <div>Error loading page</div>
    if (!page) return notFound()

    return (
        <div className="container mx-auto px-4 py-8">
            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-4xl font-bold mb-4">{page.title}</h1>

                    {page.excerpt && (
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            {page.excerpt}
                        </p>
                    )}
                </header>

                {/* Content */}
                <div className="prose prose-lg max-w-none">
                    {page.content ? (
                        <div dangerouslySetInnerHTML={{ __html: page.content }} />
                    ) : (
                        <p>No content available.</p>
                    )}
                </div>

                {/* Metadata */}
                {page.updatedAt && (
                    <div className="border-t pt-8 mt-12 text-sm text-muted-foreground">
                        Last updated: {new Date(page.updatedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                )}
            </article>
        </div>
    )
}