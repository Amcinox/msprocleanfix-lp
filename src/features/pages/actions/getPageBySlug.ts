'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { PageWithSeo } from '../schemas'

export async function getPageBySlug(rawSlug: unknown): Promise<PageWithSeo | null> {
    try {
        const service = getUsePromptlyService()

        // Service handles validation
        const slug = String(rawSlug)
        if (!slug) {
            throw new Error('Slug is required')
        }

        const result = await service.pages.getPageBySlug(slug)

        if (!result.success || !result.data) {
            return null
        }

        // Service returns the correct format
        return result.data as PageWithSeo

    } catch (error) {
        throw error
    }
}