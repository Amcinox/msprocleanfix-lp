'use client'

import { useCategories } from '@/features/categories/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export default function CategoriesClient() {
    const searchParams = useSearchParams()
    const page = searchParams.get('page') || '1'
    const search = searchParams.get('search') || undefined

    // Pass raw search params - the hook will handle validation
    const params = { page, search }

    const { data, isLoading, error } = useCategories(params)

    if (isLoading) return <div>Loading categories...</div>
    if (error) return <div>Error loading categories</div>
    if (!data) return <div>No categories found</div>

    return (
        <>
            <h1 className="text-3xl font-bold mb-8">Categories</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {data.categories.map((category: any) => (
                    <Card key={category.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                <Link href={`/categories/${category.slug}`} className="hover:underline">
                                    {category.name}
                                </Link>
                                <Badge
                                    variant="secondary"
                                    style={{ backgroundColor: category.color || undefined }}
                                    className="ml-2"
                                >
                                    {category.articlesCount || 0}
                                </Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {category.description && (
                                <p className="text-muted-foreground line-clamp-3 mb-4">
                                    {category.description}
                                </p>
                            )}
                            <Link
                                href={`/categories/${category.slug}`}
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
                            href={`/categories?page=${pageNum}${search ? `&search=${search}` : ''}`}
                            className={`px-3 py-1 rounded border ${pageNum === parseInt(page)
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