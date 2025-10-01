import type { WebsiteConfig, ServiceResponse } from '../types'
import type { UsePromptlyService } from '../index'

export class WebsiteConfigService {
  constructor(private service: UsePromptlyService) {}

  /**
   * Get complete website configuration
   */
  async getWebsiteConfig(): Promise<ServiceResponse<WebsiteConfig | null>> {
    const cacheKey = 'website-config'
    
    return this.service.getOrSetCache(cacheKey, async () => {
      // Try to get config from KV first (faster)
      const kvResult = await this.service.getFromKV<WebsiteConfig>('config')
      if (kvResult.success && kvResult.data) {
        return kvResult.data
      }

      // Fallback to database
      const sql = `
        SELECT configKey, configValue 
        FROM website_config 
        WHERE websiteId = ?
      `

      const result = await this.service.query<{ configKey: string; configValue: string }>(
        sql, 
        [this.service.getConfig().websiteId]
      )

      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch website config')
      }

      // Transform flat key-value pairs into nested config object
      const config: WebsiteConfig = {}
      
      for (const row of result.data) {
        const keys = row.configKey.split('.')
        let current: any = config

        // Navigate to the nested object
        for (let i = 0; i < keys.length - 1; i++) {
          const key = keys[i]
          if (!current[key]) {
            current[key] = {}
          }
          current = current[key]
        }

        // Set the final value
        const finalKey = keys[keys.length - 1]
        try {
          // Try to parse as JSON first (for objects/arrays)
          current[finalKey] = JSON.parse(row.configValue)
        } catch {
          // Fallback to string value
          current[finalKey] = row.configValue
        }
      }

      // Cache the result in KV for faster future access
      await this.service.setInKV('config', config, 3600) // 1 hour cache

      return config
    }, 600) // 10 minute cache in memory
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
   * Update website configuration (saves to both DB and KV)
   */
  async updateWebsiteConfig(config: Partial<WebsiteConfig>): Promise<ServiceResponse<boolean>> {
    try {
      // Flatten the nested config object into key-value pairs
      const flatConfig = this.flattenConfig(config)
      
      // Update each config item in the database
      for (const [key, value] of Object.entries(flatConfig)) {
        const sql = `
          INSERT INTO website_config (websiteId, configKey, configValue)
          VALUES (?, ?, ?)
          ON CONFLICT (websiteId, configKey) 
          DO UPDATE SET configValue = ?, updatedAt = CURRENT_TIMESTAMP
        `
        
        const valueStr = typeof value === 'string' ? value : JSON.stringify(value)
        
        const result = await this.service.query(sql, [
          this.service.getConfig().websiteId,
          key,
          valueStr,
          valueStr
        ])
        
        if (!result.success) {
          throw new Error(`Failed to update config key: ${key}`)
        }
      }

      // Update KV cache
      const currentConfig = await this.getWebsiteConfig()
      if (currentConfig.success && currentConfig.data) {
        const mergedConfig = { ...currentConfig.data, ...config }
        await this.service.setInKV('config', mergedConfig, 3600)
      }

      // Invalidate cache
      await this.invalidateConfigCache()

      return {
        success: true,
        data: true
      }

    } catch (error) {
      return {
        success: false,
        data: false,
        error: error instanceof Error ? error.message : 'Failed to update website config'
      }
    }
  }

  /**
   * Helper to flatten nested config object
   */
  private flattenConfig(obj: any, prefix = ''): Record<string, any> {
    const result: Record<string, any> = {}
    
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key
      
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        // Recursively flatten nested objects
        Object.assign(result, this.flattenConfig(value, fullKey))
      } else {
        result[fullKey] = value
      }
    }
    
    return result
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

    const general = generalResult.data || {}
    
    return {
      success: true,
      data: {
        name: general.name,
        description: general.description,
        url: general.url,
        logo: general.logo?.imageUrl,
        favicon: general.favicon?.imageUrl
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

  /**
   * Invalidate configuration cache
   */
  async invalidateConfigCache(): Promise<ServiceResponse<boolean>> {
    const keys = ['website-config', 'config']
    
    for (const key of keys) {
      await this.service.invalidateCache(key)
    }

    return {
      success: true,
      data: true
    }
  }
}