import { Suspense } from 'react'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getCategories } from '@/features/categories/actions'
import { categoryKeys } from '@/features/categories/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import CategoriesClient from '@/features/categories/components'
import getQueryClient from '@/lib/get-query-client'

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
                <Suspense fallback={<div>Loading categories...</div>}>
                    <CategoriesClient />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}