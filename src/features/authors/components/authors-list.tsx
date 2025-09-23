'use client'

import { useAuthors } from '@/features/authors/hooks/useAuthors'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import type { GetAuthorsClient } from '@/features/authors/schemas'
import { PATHS } from '@/constants/paths'

export default function AuthorsList() {
    const searchParams = useSearchParams()
    const page = parseInt(searchParams.get('page') || '1')
    const search = searchParams.get('search')

    const queryParams: GetAuthorsClient = {
        page,
        limit: 12,
        search: search || undefined,
    }

    const { data: authorsData, isLoading, error } = useAuthors(queryParams)

    if (isLoading) return <div>Loading authors...</div>
    if (error) return <div>Error loading authors</div>
    if (!authorsData) return <div>No authors found</div>

    // Generate JSON-LD structured data for authors list (simplified client-side version)
    const currentOrigin = typeof window !== 'undefined' ? window.location.origin : ''
    const authorsListStructuredData = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Authors",
        "description": "Meet our talented team of authors and content creators",
        "url": `${currentOrigin}/authors`,
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": authorsData.pagination.total,
            "itemListElement": authorsData.authors.map((author: any, index: number) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                    "@type": "Person",
                    "name": author.name,
                    "description": author.bio || `Author with ${author.articlesCount || 0} published articles`,
                    "url": `${currentOrigin}/authors/${author.slug}`,
                    "image": author.avatar || undefined,
                    "jobTitle": "Author"
                }
            }))
        }
    }

    return (
        <>
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(authorsListStructuredData)
                }}
            />

            <h1 className="text-3xl font-bold mb-8">Authors</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {authorsData.authors.map((author: any) => (
                    <Card key={author.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <CardHeader className="text-center">
                            {author.avatar && (
                                <div className="relative h-24 w-24 mx-auto mb-4">
                                    <Image
                                        src={author.avatar}
                                        alt={author.name}
                                        fill
                                        className="rounded-full object-cover"
                                    />
                                </div>
                            )}
                            <CardTitle className="text-center">
                                <Link href={PATHS.AUTHORS.DETAIL(author.slug)} className="hover:underline">
                                    {author.name}
                                </Link>
                            </CardTitle>
                            <Badge variant="secondary" className="mx-auto">
                                {author.articlesCount || 0} articles
                            </Badge>
                        </CardHeader>
                        <CardContent className="text-center">
                            {author.bio && (
                                <p className="text-muted-foreground line-clamp-3 mb-4">
                                    {author.bio}
                                </p>
                            )}
                            <Link
                                href={PATHS.AUTHORS.DETAIL(author.slug)}
                                className="text-sm text-primary hover:underline"
                            >
                                View articles →
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Pagination */}
            {authorsData.pagination.totalPages > 1 && (
                <div className="flex justify-center mt-8 gap-2">
                    {Array.from({ length: authorsData.pagination.totalPages }, (_, i) => i + 1).map((pageNum) => {
                        const searchParams = new URLSearchParams()
                        if (pageNum > 1) searchParams.set('page', pageNum.toString())
                        if (search) searchParams.set('search', search)
                        const queryString = searchParams.toString()
                        const href = queryString ? `${PATHS.AUTHORS.LIST}?${queryString}` : PATHS.AUTHORS.LIST

                        return (
                            <Link
                                key={pageNum}
                                href={href}
                                className={`px-3 py-1 rounded border ${pageNum === page
                                    ? 'bg-primary text-primary-foreground'
                                    : 'hover:bg-muted'
                                    }`}
                            >
                                {pageNum}
                            </Link>
                        )
                    })}
                </div>
            )}
        </>
    )
}