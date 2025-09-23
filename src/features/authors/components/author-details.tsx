'use client'

import { useAuthorBySlug } from '@/features/authors/hooks'
import { useArticles } from '@/features/articles/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { notFound } from 'next/navigation'

interface AuthorDetailsProps {
    slug: string
    initialAuthorData?: any
    initialArticlesData?: any
}

export default function AuthorDetails({
    slug,
    initialAuthorData,
    initialArticlesData
}: AuthorDetailsProps) {
    const searchParams = useSearchParams()
    const page = parseInt(searchParams.get('page') || '1')
    const search = searchParams.get('search')

    const { data: author, isLoading: authorLoading, error: authorError } = useAuthorBySlug(slug)

    const { data: articlesData, isLoading: articlesLoading, error: articlesError } = useArticles({
        page,
        limit: 12,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
        authorSlug: slug,
        search: search || undefined,
    })

    // Use server data if available, otherwise use query data
    const authorData = author || initialAuthorData
    const articlesResult = articlesData || initialArticlesData

    if (authorLoading && !initialAuthorData) return <div>Loading author...</div>
    if (authorError) return <div>Error loading author</div>
    if (!authorData) return notFound()

    // Parse social media links
    let socialLinks = {}
    try {
        socialLinks = authorData.social ? JSON.parse(authorData.social) : {}
    } catch (e) {
        socialLinks = {}
    }

    return (
        <>
            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground">
                <Link href="/authors" className="hover:underline">Authors</Link>
                <span className="mx-2">/</span>
                <span>{authorData.name}</span>
            </nav>

            {/* Author Header */}
            <div className="flex flex-col md:flex-row gap-8 mb-8">
                {authorData.avatar && (
                    <div className="relative h-32 w-32 flex-shrink-0">
                        <Image
                            src={authorData.avatar}
                            alt={authorData.name}
                            fill
                            className="rounded-full object-cover"
                        />
                    </div>
                )}

                <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                        <h1 className="text-4xl font-bold">{authorData.name}</h1>
                        <Badge variant="secondary">
                            {authorData.articlesCount || 0} articles
                        </Badge>
                    </div>

                    {authorData.bio && (
                        <p className="text-lg text-muted-foreground mb-4">
                            {authorData.bio}
                        </p>
                    )}

                    {/* Social Links */}
                    {Object.keys(socialLinks).length > 0 && (
                        <div className="flex gap-4">
                            {(socialLinks as any).website && (
                                <Link
                                    href={(socialLinks as any).website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    Website
                                </Link>
                            )}
                            {(socialLinks as any).twitter && (
                                <Link
                                    href={`https://twitter.com/${(socialLinks as any).twitter}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    Twitter
                                </Link>
                            )}
                            {(socialLinks as any).linkedin && (
                                <Link
                                    href={(socialLinks as any).linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    LinkedIn
                                </Link>
                            )}
                            {(socialLinks as any).github && (
                                <Link
                                    href={`https://github.com/${(socialLinks as any).github}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    GitHub
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Articles */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6">Articles by {authorData.name}</h2>

                {articlesLoading && !initialArticlesData && <div>Loading articles...</div>}
                {articlesError && <div>Error loading articles</div>}

                {articlesResult && (
                    <>
                        {articlesResult.articles.length === 0 ? (
                            <p className="text-muted-foreground">No articles found by this author.</p>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {articlesResult.articles.map((article: any) => (
                                    <Card key={article.id} className="overflow-hidden">
                                        {article.coverImage && (
                                            <div className="relative h-48 w-full">
                                                <Image
                                                    src={article.coverImage}
                                                    alt={article.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                        <CardHeader>
                                            <CardTitle className="line-clamp-2">
                                                <Link href={`/articles/${article.slug}`} className="hover:underline">
                                                    {article.title}
                                                </Link>
                                            </CardTitle>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                {article.publishedAt && (
                                                    <span>
                                                        {new Date(article.publishedAt).toLocaleDateString()}
                                                    </span>
                                                )}
                                                {article.readingTime && (
                                                    <span>• {article.readingTime} min read</span>
                                                )}
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            {article.excerpt && (
                                                <p className="text-muted-foreground line-clamp-3 mb-4">
                                                    {article.excerpt}
                                                </p>
                                            )}
                                            <div className="flex items-center gap-2">
                                                {article.category && (
                                                    <Badge
                                                        variant="secondary"
                                                        style={{ backgroundColor: article.category.color || undefined }}
                                                    >
                                                        <Link href={`/categories/${article.category.slug}`}>
                                                            {article.category.name}
                                                        </Link>
                                                    </Badge>
                                                )}
                                                {article.parsedTags?.slice(0, 2).map((tag: string) => (
                                                    <Badge key={tag} variant="outline">
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {articlesResult.pagination.totalPages > 1 && (
                            <div className="flex justify-center mt-8 gap-2">
                                {Array.from({ length: articlesResult.pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                                    <Link
                                        key={pageNum}
                                        href={`/authors/${slug}?page=${pageNum}${search ? `&search=${search}` : ''}`}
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
                    </>
                )}
            </div>
        </>
    )
}