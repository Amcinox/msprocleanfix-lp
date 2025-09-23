import { Suspense } from 'react'
import { Metadata } from 'next'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import { getCategoryBySlug } from '@/features/categories/actions'
import { getArticles } from '@/features/articles/actions'
import { categoryKeys } from '@/features/categories/constants/query-keys'
import { articleKeys } from '@/features/articles/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { CategoryDetails } from '@/features/categories/components'
import CategoryDetailsSkeleton from '@/features/categories/components/category-details-skeleton'
import getQueryClient from '@/lib/get-query-client'
import { generateCategorySEO } from '@/lib/seo'

interface CategoryPageProps {
    params: Promise<{
        slug: string
    }>
    searchParams: Promise<{
        page?: string
        search?: string
    }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { slug } = await params

    try {
        const category = await getCategoryBySlug(slug)

        if (!category) {
            return {
                title: 'Category Not Found',
                description: 'The requested category could not be found.',
            }
        }

        return await generateCategorySEO({ ...category, slug })
    } catch (error) {
        return {
            title: 'Category Not Found',
            description: 'The requested category could not be found.',
        }
    }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params
    const searchParamsData = await searchParams

    const queryClient = getQueryClient()

    try {
        // Prefetch category data - let action handle validation
        await queryClient.prefetchQuery({
            queryKey: categoryKeys.detail(slug),
            queryFn: () => getCategoryBySlug(slug),
        })

        // Prefetch articles data - pass all params to action for validation
        await queryClient.prefetchQuery({
            queryKey: articleKeys.list({
                ...searchParamsData,
                categorySlug: slug,
            }),
            queryFn: () => getArticles({
                ...searchParamsData,
                categorySlug: slug,
            }),
        })
    } catch (error) {
        notFound()
    }

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<CategoryDetailsSkeleton />}>
                    <CategoryDetails slug={slug} />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}