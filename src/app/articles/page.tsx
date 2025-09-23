import { Suspense } from 'react'
import { getArticles } from '@/features/articles/actions'
import { articleKeys } from '@/features/articles/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { HydrationProvider } from '@/components/hydration-provider'
import { ArticlesList } from '@/features/articles/components'

interface ArticlesPageProps {
    searchParams: Promise<{
        page?: string
        category?: string
        author?: string
        search?: string
    }>
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
    const params = await searchParams
    const page = parseInt(params.page || '1')
    const category = params.category
    const author = params.author
    const search = params.search

    const queryParams = {
        page,
        limit: 12,
        sortBy: 'publishedAt' as const,
        sortOrder: 'desc' as const,
        categorySlug: category || undefined,
        authorSlug: author || undefined,
        search: search || undefined,
    }

    // Fetch data on server
    let initialData = null
    try {
        initialData = await getArticles(queryParams)
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const queryKey = [...articleKeys.list(queryParams)]

    return (
        <PageContainer>
            <HydrationProvider queryKey={queryKey} data={initialData}>
                <Suspense fallback={<div>Loading articles...</div>}>
                    <ArticlesList initialData={initialData} />
                </Suspense>
            </HydrationProvider>
        </PageContainer>
    )
}