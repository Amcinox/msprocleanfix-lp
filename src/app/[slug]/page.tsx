import { Suspense } from 'react'
import { Metadata } from 'next'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import { getPageBySlug } from '@/features/pages/actions'
import { pageKeys } from '@/features/pages/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { PageDetails, PageDetailsSkeleton } from '@/features/pages/components'
import { generatePageSEO, generateStructuredData } from '@/lib/seo'
import getQueryClient from '@/lib/get-query-client'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params

    try {
        const page = await getPageBySlug(slug)

        if (!page) {
            return {
                title: 'Page Not Found',
                description: 'The requested page could not be found.',
            }
        }

        // Generate structured data
        const structuredData = await generateStructuredData('WebPage', { page })

        const metadata = await generatePageSEO(page)

        return {
            ...metadata,
            other: {
                'structured-data': JSON.stringify(structuredData)
            }
        }
    } catch {
        return {
            title: 'Page',
            description: 'Learn more about this page.',
        }
    }
}

export default async function DynamicPage({ params }: PageProps) {
    const { slug } = await params

    const queryClient = getQueryClient()

    try {
        // Prefetch page data
        await queryClient.fetchQuery({
            queryKey: pageKeys.detail(slug),
            queryFn: () => getPageBySlug(slug),
        })
    } catch (error) {
        notFound()
    }

    const dehydratedState = dehydrate(queryClient)

    return (
        <PageContainer>
            <HydrationBoundary state={dehydratedState}>
                <Suspense fallback={<PageDetailsSkeleton />}>
                    <PageDetails slug={slug} />
                </Suspense>
            </HydrationBoundary>
        </PageContainer>
    )
}