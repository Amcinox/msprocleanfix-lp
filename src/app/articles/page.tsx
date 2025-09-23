import { Suspense } from 'react'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getArticles } from '@/features/articles/actions'
import { articleKeys } from '@/features/articles/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { ArticlesList } from '@/features/articles/components'
import ArticlesListSkeleton from '@/features/articles/components/articles-list-skeleton'
import getQueryClient from '@/lib/get-query-client'
import { generateArticlesListSEO } from '@/lib/seo'

export async function generateMetadata() {
    return await generateArticlesListSEO()
}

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

    const queryClient = getQueryClient()

    try {
        // Pass all params directly to action for validation
        await queryClient.prefetchQuery({
            queryKey: articleKeys.list(params),
            queryFn: () => getArticles(params),
        })
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<ArticlesListSkeleton />}>
                    <ArticlesList />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}