'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'

export async function getArticles(rawParams: unknown) {
    const service = getUsePromptlyService()
    const result = await service.articles.getArticlesFromRaw(rawParams)

    if (!result.success) {
        throw new Error(result.error || 'Failed to fetch articles')
    }

    // Transform service response to expected component format
    return {
        articles: result.data,
        pagination: {
            page: result.meta?.page || 1,
            limit: result.meta?.limit || 12,
            total: result.meta?.total || 0,
            totalPages: Math.ceil((result.meta?.total || 0) / (result.meta?.limit || 12)),
        }
    }
}