'use client'

import { useCategoryBySlug } from '@/features/categories/hooks'
import { useArticles } from '@/features/articles/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { notFound } from 'next/navigation'

interface CategoryDetailsProps {
    slug: string
    initialCategoryData?: any
    initialArticlesData?: any
}

export default function CategoryDetails({
    slug,
    initialCategoryData,
    initialArticlesData
}: CategoryDetailsProps) {
    const searchParams = useSearchParams()
    const page = parseInt(searchParams.get('page') || '1')
    const search = searchParams.get('search')

    const { data: category, isLoading: categoryLoading, error: categoryError } = useCategoryBySlug(slug)

    const { data: articlesData, isLoading: articlesLoading, error: articlesError } = useArticles({
        page,
        limit: 12,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
        categorySlug: slug,
        search: search || undefined,
    })

    // Use server data if available, otherwise use query data
    const categoryData = category || initialCategoryData
    const articlesResult = articlesData || initialArticlesData

    if (categoryLoading && !initialCategoryData) return <div>Loading category...</div>
    if (categoryError) return <div>Error loading category</div>
    if (!categoryData) return notFound()

    return (
        <>
            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground">
                <Link href="/categories" className="hover:underline">Categories</Link>
                <span className="mx-2">/</span>
                <span>{categoryData.name}</span>
            </nav>

            {/* Category Header */}
            <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                    <h1 className="text-4xl font-bold">{categoryData.name}</h1>
                    <Badge
                        variant="secondary"
                        style={{ backgroundColor: categoryData.color || undefined }}
                    >
                        {categoryData.articlesCount || 0} articles
                    </Badge>
                </div>

                {categoryData.description && (
                    <p className="text-lg text-muted-foreground max-w-3xl">
                        {categoryData.description}
                    </p>
                )}
            </div>

            {/* Category Image */}
            {categoryData.image && (
                <div className="relative h-64 w-full mb-8 rounded-lg overflow-hidden">
                    <Image
                        src={categoryData.image}
                        alt={categoryData.name}
                        fill
                        className="object-cover"
                    />
                </div>
            )}

            {/* Articles */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6">Articles in {categoryData.name}</h2>

                {articlesLoading && !initialArticlesData && <div>Loading articles...</div>}
                {articlesError && <div>Error loading articles</div>}

                {articlesResult && (
                    <>
                        {articlesResult.articles.length === 0 ? (
                            <p className="text-muted-foreground">No articles found in this category.</p>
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
                                        href={`/categories/${slug}?page=${pageNum}${search ? `&search=${search}` : ''}`}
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