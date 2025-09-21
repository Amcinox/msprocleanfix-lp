'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { websiteConfigSchema, WebsiteConfig } from '../schemas'


export async function getWebsiteConfig(): Promise<WebsiteConfig | null> {
    try {
        const { env } = getRequestContext()
        const kv = env.KV
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        const configKey = `${websiteId}:configuration`
        const configData = await kv.get(configKey)

        if (!configData) {
            return null
        }

        const parsedConfig = JSON.parse(configData)
        return websiteConfigSchema.parse(parsedConfig)
    } catch (error) {
        // Error fetching website config
        throw error
    }
}