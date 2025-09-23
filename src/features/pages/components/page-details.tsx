'use client'

import { usePageBySlug } from '@/features/pages/hooks'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Paths } from '@/routes/paths'

interface PageDetailsProps {
    slug: string
}

export default function PageDetails({ slug }: PageDetailsProps) {
    const { data: page, isLoading, error } = usePageBySlug(slug)

    if (isLoading) return <div>Loading page...</div>
    if (error) return <div>Error loading page</div>
    if (!page) return notFound()

    return (
        <>
            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground">
                <Link href={Paths.home.root} className="hover:underline">Home</Link>
                <span className="mx-2">/</span>
                <span>{page.title}</span>
            </nav>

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
                <div className="prose prose-lg max-w-none mb-12">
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
        </>
    )
}