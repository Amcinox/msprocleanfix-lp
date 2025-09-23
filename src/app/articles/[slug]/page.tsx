import { Suspense } from 'react'
import { getArticleBySlug, getRelatedArticles } from '@/features/articles/actions'
import { articleKeys } from '@/features/articles/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { HydrationProvider } from '@/components/hydration-provider'
import { ArticleDetails } from '@/features/articles/components'

interface ArticlePageProps {
    params: Promise<{
        slug: string
    }>
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { slug } = await params

    // Fetch data on server
    let initialArticleData = null
    let initialRelatedData = null

    try {
        // Fetch article data
        initialArticleData = await getArticleBySlug(slug)

        // Fetch related articles data
        if (initialArticleData) {
            initialRelatedData = await getRelatedArticles(
                initialArticleData.id,
                initialArticleData.categoryId,
                3
            )
        }
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const articleQueryKey = [...articleKeys.detail(slug)]
    const relatedQueryKey = initialArticleData
        ? [...articleKeys.related(initialArticleData.id, initialArticleData.categoryId, 3)]
        : []

    return (
        <PageContainer>
            <HydrationProvider queryKey={articleQueryKey} data={initialArticleData}>
                <HydrationProvider queryKey={relatedQueryKey} data={initialRelatedData}>
                    <Suspense fallback={<div>Loading article...</div>}>
                        <ArticleDetails
                            slug={slug}
                            initialArticleData={initialArticleData}
                            initialRelatedData={initialRelatedData}
                        />
                    </Suspense>
                </HydrationProvider>
            </HydrationProvider>
        </PageContainer>
    )
}