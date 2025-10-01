import { Suspense } from 'react'
import { Metadata } from 'next'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import { getArticleBySlug, getRelatedArticles } from '@/features/articles/actions'
import { articleKeys } from '@/features/articles/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { ArticleDetails } from '@/features/articles/components'
import ArticleDetailsSkeleton from '@/features/articles/components/article-details-skeleton'
import getQueryClient from '@/lib/get-query-client'
import { generateArticleSEO, generateStructuredData } from '@/lib/seo'

interface ArticlePageProps {
    params: Promise<{
        slug: string
    }>
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params

    try {
        const article = await getArticleBySlug(slug)

        if (!article) {
            return {
                title: 'Article Not Found',
                description: 'The requested article could not be found.',
            }
        }

        // Generate structured data for articles
        const structuredData = await generateStructuredData('Article', { article })

        const metadata = await generateArticleSEO({ ...article, slug })

        return {
            ...metadata,
            other: {
                'structured-data': JSON.stringify(structuredData)
            }
        }
    } catch (error) {
        return {
            title: 'Article Not Found',
            description: 'The requested article could not be found.',
        }
    }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { slug } = await params

    const queryClient = getQueryClient()

    try {
        // Prefetch article data
        const article = await queryClient.fetchQuery({
            queryKey: articleKeys.detail(slug),
            queryFn: () => getArticleBySlug(slug),
        })

        // Prefetch related articles if article exists
        if (article) {
            await queryClient.prefetchQuery({
                queryKey: articleKeys.related(article.id, article.categoryId, 3),
                queryFn: () => getRelatedArticles(article.id, article.categoryId, 3),
            })
        }
    } catch (error) {
        notFound()
    }

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<ArticleDetailsSkeleton />}>
                    <ArticleDetails slug={slug} />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}