import { Suspense } from 'react'
import { getAuthors } from '@/features/authors/actions'
import { authorKeys } from '@/features/authors/hooks'
import PageContainer from '@/components/layout/page-container'
import { HydrationProvider } from '@/components/hydration-provider'
import { AuthorsList } from '@/features/authors/components'

interface AuthorsPageProps {
    searchParams: Promise<{
        page?: string
        search?: string
    }>
}

export default async function AuthorsPage({ searchParams }: AuthorsPageProps) {
    const params = await searchParams
    const page = parseInt(params.page || '1')
    const search = params.search

    const queryParams = {
        page,
        limit: 12,
        search: search || undefined,
    }

    // Fetch data on server
    let initialData = null
    try {
        initialData = await getAuthors(queryParams)
    } catch (error) {
        // Server-side error - will fall back to client-side fetching
    }

    const queryKey = [...authorKeys.list(queryParams)]

    return (
        <PageContainer>
            <HydrationProvider queryKey={queryKey} data={initialData}>
                <Suspense fallback={<div>Loading authors...</div>}>
                    <AuthorsList initialData={initialData} />
                </Suspense>
            </HydrationProvider>
        </PageContainer>
    )
}