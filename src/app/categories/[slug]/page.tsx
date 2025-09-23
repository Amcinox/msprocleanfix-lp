import { Suspense } from 'react'
import { getCategoryBySlug } from '@/features/categories/actions'
import { getArticles } from '@/features/articles/actions'
import { categoryKeys } from '@/features/categories/constants/query-keys'
import { articleKeys } from '@/features/articles/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { HydrationProvider } from '@/components/hydration-provider'
import { CategoryDetails } from '@/features/categories/components'

interface CategoryPageProps {
    params: Promise<{
        slug: string
    }>
    searchParams: Promise<{
        page?: string
        search?: string
    }>
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params
    const searchParamsData = await searchParams
    const page = parseInt(searchParamsData.page || '1')
    const search = searchParamsData.search

    // Fetch data on server
    let initialCategoryData = null
    let initialArticlesData = null

    try {
        // Fetch category data
        initialCategoryData = await getCategoryBySlug(slug)

        // Fetch articles data
        if (initialCategoryData) {
            const articlesParams = {
                page,
                limit: 12,
                sortBy: 'publishedAt' as const,
                sortOrder: 'desc' as const,
                categorySlug: slug,
                search: search || undefined,
            }
            initialArticlesData = await getArticles(articlesParams)
        }
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const categoryQueryKey = [...categoryKeys.detail(slug)]
    const articlesQueryKey = [...articleKeys.list({
        page,
        limit: 12,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
        categorySlug: slug,
        search: search || undefined,
    })]

    return (
        <PageContainer>
            <HydrationProvider queryKey={categoryQueryKey} data={initialCategoryData}>
                <HydrationProvider queryKey={articlesQueryKey} data={initialArticlesData}>
                    <Suspense fallback={<div>Loading category...</div>}>
                        <CategoryDetails
                            slug={slug}
                            initialCategoryData={initialCategoryData}
                            initialArticlesData={initialArticlesData}
                        />
                    </Suspense>
                </HydrationProvider>
            </HydrationProvider>
        </PageContainer>
    )
}