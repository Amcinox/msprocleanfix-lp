import type { 
  UsePromptlyConfig, 
  ServiceResponse
} from './types'
import { ArticlesService } from './modules/articles'
import { CategoriesService } from './modules/categories'
import { AuthorsService } from './modules/authors'
import { PagesService } from './modules/pages'
import { WebsiteConfigService } from './modules/website-config'
import { SeoService } from './modules/seo'

/**
 * UsePromptly Service - A comprehensive service layer for content management
 * Supports Cloudflare D1 database and KV storage
 */
export class UsePromptlyService {
  private config: UsePromptlyConfig
  private d1: any // Cloudflare D1 instance
  private kv: any // Cloudflare KV instance
  
  // Service modules
  public readonly articles: ArticlesService
  public readonly categories: CategoriesService
  public readonly authors: AuthorsService
  public readonly pages: PagesService
  public readonly websiteConfig: WebsiteConfigService
  public readonly seo: SeoService

  constructor(config: UsePromptlyConfig) {
    this.config = {
      ...config,
      environment: config.environment || 'development',
      cache: {
        enabled: config.cache?.enabled ?? true,
        ttl: config.cache?.ttl ?? 300, // 5 minutes default
      }
    }

    // Initialize D1 connection
    if (config.d1?.binding) {
      this.d1 = config.d1.binding
    } else if (config.d1?.connectionString) {
      // Handle alternative D1 connection if needed
      // This would be for local development or custom setups
      throw new Error('Connection string D1 setup not implemented yet')
    } else {
      throw new Error('D1 database configuration is required')
    }

    // Initialize KV connection
    if (config.kv?.binding) {
      this.kv = config.kv.binding
    } else if (config.kv?.namespace) {
      // Handle alternative KV connection if needed
      throw new Error('Namespace KV setup not implemented yet')
    }

    // Initialize service modules
    this.articles = new ArticlesService(this)
    this.categories = new CategoriesService(this)
    this.authors = new AuthorsService(this)
    this.pages = new PagesService(this)
    this.websiteConfig = new WebsiteConfigService(this)
    this.seo = new SeoService(this)
  }

  /**
   * Get the D1 database instance
   */
  getD1() {
    return this.d1
  }

  /**
   * Get the KV storage instance
   */
  getKV() {
    return this.kv
  }

  /**
   * Get the service configuration
   */
  getConfig() {
    return this.config
  }

  /**
   * Execute a D1 query with error handling
   */
  async query<T = any>(sql: string, params?: any[]): Promise<ServiceResponse<T[]>> {
    try {
      const result = await this.d1.prepare(sql).bind(...(params || [])).all()
      
      return {
        success: true,
        data: result.results as T[],
        meta: {
          total: result.results?.length || 0
        }
      }
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Database query failed'
      }
    }
  }

  /**
   * Execute a D1 query and return first result
   */
  async queryFirst<T = any>(sql: string, params?: any[]): Promise<ServiceResponse<T | null>> {
    try {
      const result = await this.d1.prepare(sql).bind(...(params || [])).first()
      
      return {
        success: true,
        data: result as T || null
      }
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Database query failed'
      }
    }
  }

  /**
   * Get data from KV with cache support
   */
  async getFromKV<T = any>(key: string, type: 'text' | 'json' | 'arrayBuffer' = 'json'): Promise<ServiceResponse<T | null>> {
    if (!this.kv) {
      return {
        success: false,
        data: null,
        error: 'KV storage not configured'
      }
    }

    try {
      const cacheKey = `${this.config.websiteId}:${key}`
      let result: T | null = null

      if (type === 'json') {
        result = await this.kv.get(cacheKey, 'json')
      } else if (type === 'text') {
        result = await this.kv.get(cacheKey, 'text') as T
      } else {
        result = await this.kv.get(cacheKey, 'arrayBuffer') as T
      }

      return {
        success: true,
        data: result
      }
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'KV get failed'
      }
    }
  }

  /**
   * Set data in KV with optional TTL
   */
  async setInKV(key: string, value: any, ttl?: number): Promise<ServiceResponse<boolean>> {
    if (!this.kv) {
      return {
        success: false,
        data: false,
        error: 'KV storage not configured'
      }
    }

    try {
      const cacheKey = `${this.config.websiteId}:${key}`
      const options: any = {}
      
      if (ttl || this.config.cache?.ttl) {
        options.expirationTtl = ttl || this.config.cache?.ttl
      }

      await this.kv.put(cacheKey, JSON.stringify(value), options)

      return {
        success: true,
        data: true
      }
    } catch (error) {
      return {
        success: false,
        data: false,
        error: error instanceof Error ? error.message : 'KV set failed'
      }
    }
  }

  /**
   * Delete data from KV
   */
  async deleteFromKV(key: string): Promise<ServiceResponse<boolean>> {
    if (!this.kv) {
      return {
        success: false,
        data: false,
        error: 'KV storage not configured'
      }
    }

    try {
      const cacheKey = `${this.config.websiteId}:${key}`
      await this.kv.delete(cacheKey)

      return {
        success: true,
        data: true
      }
    } catch (error) {
      return {
        success: false,
        data: false,
        error: error instanceof Error ? error.message : 'KV delete failed'
      }
    }
  }

  /**
   * Get cached data or execute function and cache result
   */
  async getOrSetCache<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttl?: number
  ): Promise<ServiceResponse<T>> {
    if (!this.config.cache?.enabled) {
      // Cache disabled, execute fetcher directly
      try {
        const data = await fetcher()
        return {
          success: true,
          data
        }
      } catch (error) {
        return {
          success: false,
          data: null as any,
          error: error instanceof Error ? error.message : 'Fetcher failed'
        }
      }
    }

    // Try to get from cache first
    const cached = await this.getFromKV<T>(key)
    if (cached.success && cached.data !== null) {
      return {
        success: true,
        data: cached.data
      }
    }

    // Cache miss or error, execute fetcher
    try {
      const data = await fetcher()
      
      // Cache the result
      await this.setInKV(key, data, ttl)
      
      return {
        success: true,
        data
      }
    } catch (error) {
      return {
        success: false,
        data: null as any,
        error: error instanceof Error ? error.message : 'Fetcher failed'
      }
    }
  }

  /**
   * Invalidate cache for a specific key or pattern
   */
  async invalidateCache(keyOrPattern: string): Promise<ServiceResponse<boolean>> {
    try {
      // For now, just delete the specific key
      // In the future, could support pattern matching for bulk invalidation
      const result = await this.deleteFromKV(keyOrPattern)
      return result
    } catch (error) {
      return {
        success: false,
        data: false,
        error: error instanceof Error ? error.message : 'Cache invalidation failed'
      }
    }
  }

  /**
   * Health check for the service
   */
  async healthCheck(): Promise<ServiceResponse<{ status: string; services: Record<string, boolean> }>> {
    const services = {
      d1: false,
      kv: false
    }

    // Test D1 connection
    try {
      await this.d1.prepare('SELECT 1').first()
      services.d1 = true
    } catch {
      // D1 connection failed
    }

    // Test KV connection
    if (this.kv) {
      try {
        await this.kv.get('health-check')
        services.kv = true
      } catch {
        // KV connection failed
      }
    } else {
      services.kv = true // No KV configured is considered OK
    }

    const allHealthy = Object.values(services).every(Boolean)

    return {
      success: true,
      data: {
        status: allHealthy ? 'healthy' : 'degraded',
        services
      }
    }
  }
}

/**
 * Factory function to create a UsePromptly service instance
 */
export function createUsePromptlyService(config: UsePromptlyConfig): UsePromptlyService {
  return new UsePromptlyService(config)
}

/**
 * Export types for external use
 */
export type { UsePromptlyConfig, ServiceResponse } from './types'