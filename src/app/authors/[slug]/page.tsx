import { Suspense } from 'react'
import { getAuthorBySlug } from '@/features/authors/actions'
import { getArticles } from '@/features/articles/actions'
import { authorKeys } from '@/features/authors/hooks'
import { articleKeys } from '@/features/articles/hooks'
import PageContainer from '@/components/layout/page-container'
import { HydrationProvider } from '@/components/hydration-provider'
import { AuthorDetails } from '@/features/authors/components'

interface AuthorPageProps {
    params: Promise<{
        slug: string
    }>
    searchParams: Promise<{
        page?: string
        search?: string
    }>
}

export default async function AuthorPage({ params, searchParams }: AuthorPageProps) {
    const { slug } = await params
    const searchParamsData = await searchParams
    const page = parseInt(searchParamsData.page || '1')
    const search = searchParamsData.search

    // Fetch data on server
    let initialAuthorData = null
    let initialArticlesData = null

    try {
        // Fetch author data
        initialAuthorData = await getAuthorBySlug(slug)

        // Fetch articles data
        if (initialAuthorData) {
            const articlesParams = {
                page,
                limit: 12,
                sortBy: 'publishedAt' as const,
                sortOrder: 'desc' as const,
                authorSlug: slug,
                search: search || undefined,
            }
            initialArticlesData = await getArticles(articlesParams)
        }
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const authorQueryKey = [...authorKeys.detail(slug)]
    const articlesQueryKey = [...articleKeys.list({
        page,
        limit: 12,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
        authorSlug: slug,
        search: search || undefined,
    })]

    return (
        <PageContainer>
            <HydrationProvider queryKey={authorQueryKey} data={initialAuthorData}>
                <HydrationProvider queryKey={articlesQueryKey} data={initialArticlesData}>
                    <Suspense fallback={<div>Loading author...</div>}>
                        <AuthorDetails
                            slug={slug}
                            initialAuthorData={initialAuthorData}
                            initialArticlesData={initialArticlesData}
                        />
                    </Suspense>
                </HydrationProvider>
            </HydrationProvider>
        </PageContainer>
    )
}