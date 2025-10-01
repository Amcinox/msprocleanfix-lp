'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { getCategoriesClientSchema, CategoryWithCount } from '../schemas'

export async function getCategories(rawParams: unknown): Promise<{
    categories: CategoryWithCount[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}> {
    try {
        const service = getUsePromptlyService()

        // Validate and provide defaults using Zod schema
        const params = getCategoriesClientSchema.parse(rawParams)
        const { filters = {}, pagination = { page: 1, limit: 12 }, sortBy = 'name', sortOrder = 'asc' } = params
        const { page, limit } = pagination

        const result = await service.categories.getCategories({
            pagination: { page, limit },
            sort: { field: sortBy, direction: sortOrder as 'asc' | 'desc' },
            includeStats: true,
            search: filters.search || undefined
        })

        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch categories')
        }

        // Service returns the correct format
        const categories = result.data as CategoryWithCount[]

        return {
            categories,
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