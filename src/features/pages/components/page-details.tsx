'use client'

import { usePageBySlug } from '@/features/pages/hooks'
import { notFound } from 'next/navigation'

interface PageDetailsProps {
    slug: string
    initialData?: any
}

export default function PageDetails({ slug, initialData }: PageDetailsProps) {
    const { data: page, isLoading, error } = usePageBySlug(slug)

    // Use server data if available, otherwise use query data
    const pageData = page || initialData

    if (isLoading && !initialData) return <div>Loading page...</div>
    if (error) return <div>Error loading page</div>
    if (!pageData) return notFound()

    return (
        <article className="max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-8">
                <h1 className="text-4xl font-bold mb-4">{pageData.title}</h1>

                {pageData.excerpt && (
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        {pageData.excerpt}
                    </p>
                )}
            </header>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
                {pageData.content ? (
                    <div dangerouslySetInnerHTML={{ __html: pageData.content }} />
                ) : (
                    <p>No content available.</p>
                )}
            </div>

            {/* Metadata */}
            {pageData.updatedAt && (
                <div className="border-t pt-8 mt-12 text-sm text-muted-foreground">
                    Last updated: {new Date(pageData.updatedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}
                </div>
            )}
        </article>
    )
}