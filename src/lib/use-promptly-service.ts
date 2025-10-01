import { getRequestContext } from '@cloudflare/next-on-pages'
import { createUsePromptlyService } from '@/services'
import type { UsePromptlyService } from '@/services'

/**
 * Initialize UsePromptlyService with Cloudflare bindings from action context
 * This utility is designed for server actions that need to access the service
 */
export function getUsePromptlyService(): UsePromptlyService {
    const { env } = getRequestContext()

    const websiteId = env.WEBSITE_ID
    if (!websiteId) {
        throw new Error('WEBSITE_ID environment variable is required')
    }

    return createUsePromptlyService({
        websiteId,
        d1: {
            binding: env.DB
        },
        kv: {
            binding: env.KV
        }
    })
}

/**
 * Hook for React Server Components to get UsePromptlyService
 */
export { getUsePromptlyService as useUsePromptlyService }