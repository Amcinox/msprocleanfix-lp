import type { 
  ArticleWithRelations, 
  ArticleFilters, 
  PaginationOptions, 
  SortOptions, 
  ServiceResponse 
} from '../types'
import type { UsePromptlyService } from '../index'

export class ArticlesService {
  constructor(private service: UsePromptlyService) {}

  /**
   * Get articles with advanced filtering, sorting, and pagination
   */
  async getArticles(options: {
    filters?: ArticleFilters
    pagination?: PaginationOptions
    sort?: SortOptions
    includeRelations?: boolean
  } = {}): Promise<ServiceResponse<ArticleWithRelations[]>> {
    const {
      filters = {},
      pagination = { page: 1, limit: 10 },
      sort = { field: 'publishedAt', direction: 'desc' },
      includeRelations = true
    } = options

    try {
      // Build the SQL query dynamically based on filters
      let sql = `
        SELECT 
          a.id, a.title, a.slug, a.excerpt, a.content, a.coverImage,
          a.status, a.featured, a.readingTime, a.tags, a.publishedAt,
          a.createdAt, a.updatedAt, a.categoryId, a.authorId, a.seoId
      `

      // Add relations if requested
      if (includeRelations) {
        sql += `,
          auth.id as author_id, auth.name as author_name, auth.slug as author_slug,
          auth.email as author_email, auth.bio as author_bio, auth.avatar as author_avatar,
          
          cat.id as category_id, cat.name as category_name, cat.slug as category_slug,
          cat.description as category_description, cat.color as category_color,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        `
      }

      sql += ' FROM articles a'

      if (includeRelations) {
        sql += `
          LEFT JOIN authors auth ON a.authorId = auth.id
          LEFT JOIN categories cat ON a.categoryId = cat.id
          LEFT JOIN seo seo ON a.seoId = seo.id
        `
      }

      // Build WHERE clause
      const whereConditions: string[] = []
      const params: any[] = []

      // Website filtering (important for multi-tenant)
      whereConditions.push('a.websiteId = ?')
      params.push(this.service.getConfig().websiteId)

      // Status filter
      if (filters.status) {
        whereConditions.push('a.status = ?')
        params.push(filters.status)
      }

      // Slug filter
      if ((filters as any).slug) {
        whereConditions.push('a.slug = ?')
        params.push((filters as any).slug)
      }

      // Category filters
      if (filters.categoryId) {
        whereConditions.push('a.categoryId = ?')
        params.push(filters.categoryId)
      }
      
      if (filters.categorySlug && includeRelations) {
        whereConditions.push('cat.slug = ?')
        params.push(filters.categorySlug)
      }

      // Author filters
      if (filters.authorId) {
        whereConditions.push('a.authorId = ?')
        params.push(filters.authorId)
      }
      
      if (filters.authorSlug && includeRelations) {
        whereConditions.push('auth.slug = ?')
        params.push(filters.authorSlug)
      }

      // Featured filter
      if (filters.featured !== undefined) {
        whereConditions.push('a.featured = ?')
        params.push(filters.featured ? 1 : 0)
      }

      // Date filters
      if (filters.publishedAfter) {
        whereConditions.push('a.publishedAt >= ?')
        params.push(filters.publishedAfter)
      }
      
      if (filters.publishedBefore) {
        whereConditions.push('a.publishedAt <= ?')
        params.push(filters.publishedBefore)
      }

      // Search filter
      if (filters.search) {
        whereConditions.push('(a.title LIKE ? OR a.excerpt LIKE ? OR a.content LIKE ?)')
        const searchTerm = `%${filters.search}%`
        params.push(searchTerm, searchTerm, searchTerm)
      }

      // Tag filter
      if (filters.tag) {
        whereConditions.push('a.tags LIKE ?')
        params.push(`%"${filters.tag}"%`)
      }

      if (whereConditions.length > 0) {
        sql += ' WHERE ' + whereConditions.join(' AND ')
      }

      // Add ORDER BY
      const sortField = sort.field === 'publishedAt' ? 'a.publishedAt' : `a.${sort.field}`
      sql += ` ORDER BY ${sortField} ${sort.direction.toUpperCase()}`

      // Add pagination
      const limit = Math.min(pagination.limit || 10, 100) // Max 100 items per page
      const offset = ((pagination.page || 1) - 1) * limit
      sql += ` LIMIT ${limit} OFFSET ${offset}`

      const result = await this.service.query<any>(sql, params)

      if (!result.success) {
        return result as ServiceResponse<ArticleWithRelations[]>
      }

      // Transform the flat result into structured objects
      const articles: ArticleWithRelations[] = result.data.map(row => {
        const article: ArticleWithRelations = {
          id: row.id,
          title: row.title,
          slug: row.slug,
          excerpt: row.excerpt,
          content: row.content,
          coverImage: row.coverImage,
          status: row.status,
          featured: Boolean(row.featured),
          readingTime: row.readingTime,
          tags: row.tags,
          publishedAt: row.publishedAt,
          createdAt: row.createdAt,
          updatedAt: row.updatedAt,
          categoryId: row.categoryId,
          authorId: row.authorId,
          seoId: row.seoId,
        }

        if (includeRelations) {
          // Add author relation
          if (row.author_id) {
            article.author = {
              id: row.author_id,
              name: row.author_name,
              slug: row.author_slug,
              email: row.author_email,
              bio: row.author_bio,
              avatar: row.author_avatar,
            }
          }

          // Add category relation
          if (row.category_id) {
            article.category = {
              id: row.category_id,
              name: row.category_name,
              slug: row.category_slug,
              description: row.category_description,
              color: row.category_color,
            }
          }

          // Add SEO relation
          if (row.seo_id) {
            article.seo = {
              id: row.seo_id,
              metaTitle: row.metaTitle,
              metaDescription: row.metaDescription,
              ogImage: row.ogImage,
              ogTitle: row.ogTitle,
              ogDescription: row.ogDescription,
              twitterCard: row.twitterCard,
              twitterSite: row.twitterSite,
              twitterCreator: row.twitterCreator,
              twitterImage: row.twitterImage,
              canonicalUrl: row.canonicalUrl,
              noIndex: Boolean(row.noIndex),
              noFollow: Boolean(row.noFollow),
              schema: row.schema,
              customMeta: row.customMeta,
            }
          }
        }

        return article
      })

      // Get total count for pagination
      const countSql = `
        SELECT COUNT(*) as total 
        FROM articles a 
        ${includeRelations ? `
          LEFT JOIN authors auth ON a.authorId = auth.id
          LEFT JOIN categories cat ON a.categoryId = cat.id
        ` : ''}
        ${whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''}
      `
      
      const countResult = await this.service.queryFirst<{ total: number }>(
        countSql, 
        params.slice(0, whereConditions.length) // Only use params for WHERE conditions
      )

      const total = countResult.success ? (countResult.data?.total || 0) : 0
      const hasMore = offset + articles.length < total

      return {
        success: true,
        data: articles,
        meta: {
          total,
          page: pagination.page || 1,
          limit,
          hasMore
        }
      }

    } catch (error) {
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch articles'
      }
    }
  }

  /**
   * Get a single article by slug with all relations
   */
  async getArticleBySlug(slug: string): Promise<ServiceResponse<ArticleWithRelations | null>> {
    const cacheKey = `article:slug:${slug}`
    
    return this.service.getOrSetCache(cacheKey, async () => {
      const result = await this.getArticles({
        filters: { slug },
        pagination: { limit: 1 },
        includeRelations: true
      })

      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch article')
      }

      return result.data[0] || null
    })
  }

  /**
   * Get a single article by ID with all relations
   */
  async getArticleById(id: string): Promise<ServiceResponse<ArticleWithRelations | null>> {
    const cacheKey = `article:id:${id}`
    
    return this.service.getOrSetCache(cacheKey, async () => {
      const sql = `
        SELECT 
          a.id, a.title, a.slug, a.excerpt, a.content, a.coverImage,
          a.status, a.featured, a.readingTime, a.tags, a.publishedAt,
          a.createdAt, a.updatedAt, a.categoryId, a.authorId, a.seoId,
          
          auth.id as author_id, auth.name as author_name, auth.slug as author_slug,
          auth.email as author_email, auth.bio as author_bio, auth.avatar as author_avatar,
          
          cat.id as category_id, cat.name as category_name, cat.slug as category_slug,
          cat.description as category_description, cat.color as category_color,
          
          seo.id as seo_id, seo.metaTitle, seo.metaDescription, seo.ogImage,
          seo.ogTitle, seo.ogDescription, seo.twitterCard, seo.twitterSite,
          seo.twitterCreator, seo.twitterImage, seo.canonicalUrl, seo.noIndex,
          seo.noFollow, seo.schema, seo.customMeta
        FROM articles a
        LEFT JOIN authors auth ON a.authorId = auth.id
        LEFT JOIN categories cat ON a.categoryId = cat.id
        LEFT JOIN seo seo ON a.seoId = seo.id
        WHERE a.id = ? AND a.websiteId = ?
      `

      const result = await this.service.queryFirst<any>(sql, [id, this.service.getConfig().websiteId])
      
      if (!result.success || !result.data) {
        return null
      }

      const row = result.data
      const article: ArticleWithRelations = {
        id: row.id,
        title: row.title,
        slug: row.slug,
        excerpt: row.excerpt,
        content: row.content,
        coverImage: row.coverImage,
        status: row.status,
        featured: Boolean(row.featured),
        readingTime: row.readingTime,
        tags: row.tags,
        publishedAt: row.publishedAt,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        categoryId: row.categoryId,
        authorId: row.authorId,
        seoId: row.seoId,
      }

      // Add relations
      if (row.author_id) {
        article.author = {
          id: row.author_id,
          name: row.author_name,
          slug: row.author_slug,
          email: row.author_email,
          bio: row.author_bio,
          avatar: row.author_avatar,
        }
      }

      if (row.category_id) {
        article.category = {
          id: row.category_id,
          name: row.category_name,
          slug: row.category_slug,
          description: row.category_description,
          color: row.category_color,
        }
      }

      if (row.seo_id) {
        article.seo = {
          id: row.seo_id,
          metaTitle: row.metaTitle,
          metaDescription: row.metaDescription,
          ogImage: row.ogImage,
          ogTitle: row.ogTitle,
          ogDescription: row.ogDescription,
          twitterCard: row.twitterCard,
          twitterSite: row.twitterSite,
          twitterCreator: row.twitterCreator,
          twitterImage: row.twitterImage,
          canonicalUrl: row.canonicalUrl,
          noIndex: Boolean(row.noIndex),
          noFollow: Boolean(row.noFollow),
          schema: row.schema,
          customMeta: row.customMeta,
        }
      }

      return article
    })
  }

  /**
   * Get featured articles
   */
  async getFeaturedArticles(limit: number = 5): Promise<ServiceResponse<ArticleWithRelations[]>> {
    return this.getArticles({
      filters: { 
        featured: true, 
        status: 'published' 
      },
      pagination: { limit },
      sort: { field: 'publishedAt', direction: 'desc' },
      includeRelations: true
    })
  }

  /**
   * Get related articles based on category and tags
   */
  async getRelatedArticles(
    articleId: string, 
    limit: number = 3
  ): Promise<ServiceResponse<ArticleWithRelations[]>> {
    const cacheKey = `related-articles:${articleId}:${limit}`
    
    return this.service.getOrSetCache(cacheKey, async () => {
      // First get the source article
      const sourceResult = await this.getArticleById(articleId)
      if (!sourceResult.success || !sourceResult.data) {
        throw new Error('Source article not found')
      }

      const sourceArticle = sourceResult.data

      // Build filters for related articles
      const filters: ArticleFilters = {
        status: 'published'
      }

      // Prefer same category
      if (sourceArticle.categoryId) {
        filters.categoryId = sourceArticle.categoryId
      }

      const result = await this.getArticles({
        filters,
        pagination: { limit: limit + 5 }, // Get extra to filter out source
        sort: { field: 'publishedAt', direction: 'desc' },
        includeRelations: true
      })

      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch related articles')
      }

      // Filter out the source article and limit results
      const relatedArticles = result.data
        .filter(article => article.id !== articleId)
        .slice(0, limit)

      return relatedArticles
    }, 300) // 5 minute cache
  }

  /**
   * Search articles with full-text search capabilities
   */
  async searchArticles(
    query: string,
    options: {
      pagination?: PaginationOptions
      filters?: Partial<ArticleFilters>
    } = {}
  ): Promise<ServiceResponse<ArticleWithRelations[]>> {
    return this.getArticles({
      filters: {
        ...options.filters,
        search: query,
        status: 'published'
      },
      pagination: options.pagination,
      sort: { field: 'publishedAt', direction: 'desc' },
      includeRelations: true
    })
  }

  /**
   * Invalidate article cache
   */
  async invalidateArticleCache(articleSlug?: string): Promise<ServiceResponse<boolean>> {
    const keys = [
      'articles:*',
      'featured-articles:*',
      'related-articles:*'
    ]

    if (articleSlug) {
      keys.push(`article:slug:${articleSlug}`)
    }

    // For now, we'll invalidate individual keys
    // In the future, we could implement pattern-based invalidation
    for (const key of keys) {
      await this.service.invalidateCache(key)
    }

    return {
      success: true,
      data: true
    }
  }
}