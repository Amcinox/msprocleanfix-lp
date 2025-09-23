import { Suspense } from 'react'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getCategories } from '@/features/categories/actions'
import { categoryKeys } from '@/features/categories/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import CategoriesClient from '@/features/categories/components'
import CategoriesListSkeleton from '@/features/categories/components/categories-list-skeleton'
import getQueryClient from '@/lib/get-query-client'
import { generateCategoriesListSEO } from '@/lib/seo'

export async function generateMetadata() {
    return await generateCategoriesListSEO()
}

interface CategoriesPageProps {
    searchParams: Promise<{
        page?: string
        search?: string
    }>
}

export default async function CategoriesPage({ searchParams }: CategoriesPageProps) {
    const params = await searchParams

    const queryClient = getQueryClient()

    // Pass search params directly to action for validation
    await queryClient.prefetchQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => getCategories(params),
    })

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<CategoriesListSkeleton />}>
                    <CategoriesClient />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}