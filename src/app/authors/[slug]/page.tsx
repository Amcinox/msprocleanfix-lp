import { Suspense } from 'react'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import { getAuthorBySlug } from '@/features/authors/actions'
import { authorKeys } from '@/features/authors/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { AuthorDetails, AuthorDetailsSkeleton } from '@/features/authors/components'
import getQueryClient from '@/lib/get-query-client'

interface AuthorPageProps {
    params: Promise<{
        slug: string
    }>
}

export default async function AuthorPage({ params }: AuthorPageProps) {
    const { slug } = await params

    const queryClient = getQueryClient()
    try {
        await queryClient.prefetchQuery({
            queryKey: authorKeys.detail(slug),
            queryFn: () => getAuthorBySlug(slug),
        })
    } catch (error) {
        notFound()
    }

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<AuthorDetailsSkeleton />}>
                    <AuthorDetails slug={slug} />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}