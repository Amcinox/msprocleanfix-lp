'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { GetPagesClient, PageWithSeo } from '../schemas'

export async function getPages(params: GetPagesClient): Promise<{
    pages: PageWithSeo[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}> {
    try {
        const service = getUsePromptlyService()

        const { page = 1, limit = 12, search, sortBy = 'title', sortOrder = 'asc' } = params

        const result = await service.pages.getPages({
            pagination: { page, limit },
            sort: { field: sortBy, direction: sortOrder as 'asc' | 'desc' },
            search: search || undefined,
            includeContent: true
        })

        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch pages')
        }

        // Service returns the correct format
        const pages = result.data as PageWithSeo[]

        return {
            pages,
            pagination: {
                page: result.meta?.page || page,
                limit: result.meta?.limit || limit,
                total: result.meta?.total || 0,
                totalPages: Math.ceil((result.meta?.total || 0) / limit),
            },
        }
    } catch (error) {
        throw error
    }
}