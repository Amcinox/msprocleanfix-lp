import type { WebsiteConfig, ServiceResponse } from '../types'
import type { UsePromptlyService } from '../index'

export class WebsiteConfigService {
    constructor(private service: UsePromptlyService) { }

    /**
     * Get complete website configuration
     */
    async getWebsiteConfig(): Promise<ServiceResponse<WebsiteConfig | null>> {
        const cacheKey = 'website-config'

        return this.service.getOrSetCache(cacheKey, async () => {
            // Get config from KV storage - this is the ONLY source of truth
            const kvResult = await this.service.getFromKV<WebsiteConfig>('config')

            if (!kvResult.success) {
                throw new Error(`Failed to fetch website config from KV: ${kvResult.error}`)
            }

            if (!kvResult.data) {
                throw new Error('Website configuration not found in KV storage. Please ensure config is properly set up.')
            }

            return kvResult.data
        })
    }

    /**
     * Get specific config section
     */
    async getConfigSection<T extends keyof WebsiteConfig>(
        section: T
    ): Promise<ServiceResponse<WebsiteConfig[T] | null>> {
        const configResult = await this.getWebsiteConfig()

        if (!configResult.success) {
            return {
                success: false,
                data: null,
                error: configResult.error
            }
        }

        return {
            success: true,
            data: configResult.data?.[section] || null
        }
    }

    /**
     * Get general website information
     */
    async getGeneralConfig(): Promise<ServiceResponse<WebsiteConfig['general'] | null>> {
        return this.getConfigSection('general')
    }

    /**
     * Get social media links
     */
    async getSocialConfig(): Promise<ServiceResponse<WebsiteConfig['social'] | null>> {
        return this.getConfigSection('social')
    }

    /**
     * Get analytics configuration
     */
    async getAnalyticsConfig(): Promise<ServiceResponse<WebsiteConfig['analytics'] | null>> {
        return this.getConfigSection('analytics')
    }

    /**
     * Get SEO defaults
     */
    async getSeoConfig(): Promise<ServiceResponse<WebsiteConfig['seo'] | null>> {
        return this.getConfigSection('seo')
    }

    /**
     * Get feature flags
     */
    async getFeaturesConfig(): Promise<ServiceResponse<WebsiteConfig['features'] | null>> {
        return this.getConfigSection('features')
    }

    /**
     * Get theme configuration
     */
    async getThemeConfig(): Promise<ServiceResponse<WebsiteConfig['theme'] | null>> {
        return this.getConfigSection('theme')
    }



    /**
     * Get website metadata for SEO and social sharing
     */
    async getWebsiteMetadata(): Promise<ServiceResponse<{
        name?: string
        description?: string
        url?: string
        logo?: string
        favicon?: string
    }>> {
        const generalResult = await this.getGeneralConfig()

        if (!generalResult.success) {
            return {
                success: false,
                data: {},
                error: generalResult.error
            }
        }

        const general = generalResult.data as WebsiteConfig['general'] | null

        return {
            success: true,
            data: {
                name: general?.name,
                description: general?.description,
                url: general?.url,
                logo: general?.logo?.imageUrl,
                favicon: general?.favicon
            }
        }
    }

    /**
     * Check if a feature is enabled
     */
    async isFeatureEnabled(feature: keyof NonNullable<WebsiteConfig['features']>): Promise<boolean> {
        const featuresResult = await this.getFeaturesConfig()

        if (!featuresResult.success || !featuresResult.data) {
            return false
        }

        return Boolean(featuresResult.data[feature])
    }


}