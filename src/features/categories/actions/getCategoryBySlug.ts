'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { CategoryWithCount } from '../schemas'

export async function getCategoryBySlug(rawSlug: unknown): Promise<CategoryWithCount | null> {
    try {
        const service = getUsePromptlyService()

        // Service handles validation
        const slug = String(rawSlug)
        if (!slug) {
            throw new Error('Slug is required')
        }

        const result = await service.categories.getCategoryBySlug(slug)

        if (!result.success || !result.data) {
            return null
        }

        // Service returns the correct format
        return result.data as CategoryWithCount

    } catch (error) {
        throw error
    }
}