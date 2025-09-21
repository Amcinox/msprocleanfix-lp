'use client'

import { useAuthors } from '@/features/authors/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'

const WEBSITE_ID = process.env.NEXT_PUBLIC_WEBSITE_ID || 'cmejzl4el0003pimiur6mp9hh'

export default function AuthorsPage() {
    const searchParams = useSearchParams()
    const page = parseInt(searchParams.get('page') || '1')
    const search = searchParams.get('search')

    const { data, isLoading, error } = useAuthors({
        websiteId: WEBSITE_ID,
        pagination: { page, limit: 12 },
        sortBy: 'name',
        sortOrder: 'asc',
        filters: {
            search: search || undefined,
        }
    })

    if (isLoading) return <div>Loading authors...</div>
    if (error) return <div>Error loading authors</div>
    if (!data) return <div>No authors found</div>

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Authors</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {data.authors.map((author) => (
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
                                <Link href={`/authors/${author.slug}`} className="hover:underline">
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
                                href={`/authors/${author.slug}`}
                                className="text-sm text-primary hover:underline"
                            >
                                View articles →
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Pagination */}
            {data.pagination.totalPages > 1 && (
                <div className="flex justify-center mt-8 gap-2">
                    {Array.from({ length: data.pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <Link
                            key={pageNum}
                            href={`/authors?page=${pageNum}${search ? `&search=${search}` : ''}`}
                            className={`px-3 py-1 rounded border ${pageNum === page
                                    ? 'bg-primary text-primary-foreground'
                                    : 'hover:bg-muted'
                                }`}
                        >
                            {pageNum}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}