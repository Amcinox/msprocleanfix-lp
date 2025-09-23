import { Suspense } from 'react'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getAuthors } from '@/features/authors/actions'
import { authorKeys } from '@/features/authors/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { AuthorsList, AuthorsListSkeleton } from '@/features/authors/components'
import getQueryClient from '@/lib/get-query-client'
import { generateAuthorsListSEO } from '@/lib/seo'

export async function generateMetadata() {
    return await generateAuthorsListSEO()
}

interface AuthorsPageProps {
    searchParams: Promise<{
        page?: string
        search?: string
    }>
}

export default async function AuthorsPage({ searchParams }: AuthorsPageProps) {
    const params = await searchParams

    const queryClient = getQueryClient()
    await queryClient.prefetchQuery({
        queryKey: authorKeys.list(params),
        queryFn: () => getAuthors(params),
    })

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<AuthorsListSkeleton />}>
                    <AuthorsList />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}