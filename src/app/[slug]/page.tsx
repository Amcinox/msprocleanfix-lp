import { Suspense } from 'react'
import { getPageBySlug } from '@/features/pages/actions'
import { pageKeys } from '@/features/pages/constants/query-keys'
import PageContainer from '@/components/layout/page-container'
import { HydrationProvider } from '@/components/hydration-provider'
import { PageDetails } from '@/features/pages/components'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

export default async function DynamicPage({ params }: PageProps) {
    const { slug } = await params

    // Fetch data on server
    let initialData = null
    try {
        initialData = await getPageBySlug(slug)
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const queryKey = [...pageKeys.detail(slug)]

    return (
        <PageContainer>
            <HydrationProvider queryKey={queryKey} data={initialData}>
                <Suspense fallback={<div>Loading page...</div>}>
                    <PageDetails slug={slug} initialData={initialData} />
                </Suspense>
            </HydrationProvider>
        </PageContainer>
    )
}