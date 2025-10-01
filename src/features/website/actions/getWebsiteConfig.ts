'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'

export async function getWebsiteConfig() {
    const service = getUsePromptlyService()
    const result = await service.websiteConfig.getWebsiteConfig()

    if (!result.success) {
        throw new Error(result.error || 'Failed to fetch website config')
    }

    return result.data
}