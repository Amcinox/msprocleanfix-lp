'use client'

import { useArticles } from '@/features/articles/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import type { GetArticlesClient } from '@/features/articles/schemas'

interface ArticlesListProps {
    initialData?: any
}

export default function ArticlesList({ initialData }: ArticlesListProps) {
    const searchParams = useSearchParams()
    const page = parseInt(searchParams.get('page') || '1')
    const category = searchParams.get('category')
    const author = searchParams.get('author')
    const search = searchParams.get('search')

    const queryParams: GetArticlesClient = {
        page,
        limit: 12,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
        categorySlug: category || undefined,
        authorSlug: author || undefined,
        search: search || undefined,
    }

    const { data, isLoading, error } = useArticles(queryParams)

    // Use server data if available, otherwise use query data
    const articlesData = data || initialData

    if (isLoading && !initialData) return <div>Loading articles...</div>
    if (error) return <div>Error loading articles</div>
    if (!articlesData) return <div>No articles found</div>

    return (
        <>
            <h1 className="text-3xl font-bold mb-8">Articles</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articlesData.articles.map((article: any) => (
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
                                {article.author && (
                                    <Link href={`/authors/${article.author.slug}`} className="hover:underline">
                                        {article.author.name}
                                    </Link>
                                )}
                                {article.publishedAt && (
                                    <span>
                                        • {new Date(article.publishedAt).toLocaleDateString()}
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

            {/* Pagination */}
            {articlesData.pagination.totalPages > 1 && (
                <div className="flex justify-center mt-8 gap-2">
                    {Array.from({ length: articlesData.pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <Link
                            key={pageNum}
                            href={`/articles?page=${pageNum}${category ? `&category=${category}` : ''}${author ? `&author=${author}` : ''}${search ? `&search=${search}` : ''}`}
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
    )
}