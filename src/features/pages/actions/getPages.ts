'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { GetPagesClient, PageWithSeo } from '../schemas'

export async function getPages(params: GetPagesClient): Promise<{
    pages: PageWithSeo[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        const { page = 1, limit = 12, search, sortBy = 'title', sortOrder = 'asc' } = params
        const offset = (page - 1) * limit

        // Build WHERE clause
        let whereClause = 'WHERE p.websiteId = ?'
        const whereParams: any[] = [websiteId]

        if (search) {
            whereClause += ' AND (p.title LIKE ? OR p.content LIKE ?)'
            whereParams.push(`%${search}%`, `%${search}%`)
        }

        // Get total count
        const countQuery = `
      SELECT COUNT(*) as total 
      FROM pages p 
      ${whereClause}
    `
        const countResult = await db.prepare(countQuery).bind(...whereParams).first()
        const total = Number(countResult?.total) || 0

        // Build ORDER BY clause
        const validSortColumns = ['title', 'createdAt', 'updatedAt']
        const validSortOrder = ['asc', 'desc']
        const orderBy = validSortColumns.includes(sortBy) ? sortBy : 'title'
        const order = validSortOrder.includes(sortOrder) ? sortOrder : 'asc'

        // Get pages with SEO
        const query = `
      SELECT 
        p.*,
        s.id as seoId, s.metaTitle, s.metaDescription, s.ogImage, s.ogTitle, s.ogDescription,
        s.twitterCard, s.twitterSite, s.twitterCreator, s.twitterImage, s.canonicalUrl,
        s.noIndex, s.noFollow, s.schema, s.customMeta,
        s.createdAt as seoCreatedAt, s.updatedAt as seoUpdatedAt
      FROM pages p
      LEFT JOIN seo s ON p.seoId = s.id
      ${whereClause}
      ORDER BY p.${orderBy} ${order.toUpperCase()}
      LIMIT ? OFFSET ?
    `

        const result = await db.prepare(query)
            .bind(...whereParams, limit, offset)
            .all()

        const pages: PageWithSeo[] = result.results.map((row: any) => ({
            id: row.id as string,
            title: row.title as string,
            slug: row.slug as string,
            content: row.content as string | null,
            excerpt: row.excerpt as string | null,
            status: row.status as 'published' | 'draft' | 'archived',
            websiteId: row.websiteId as string,
            seoId: row.seoId as string | null,
            createdAt: row.createdAt as string,
            updatedAt: row.updatedAt as string,
            seo: row.seoId ? {
                id: row.seoId as string,
                metaTitle: row.metaTitle as string | null,
                metaDescription: row.metaDescription as string | null,
                ogImage: row.ogImage as string | null,
                ogTitle: row.ogTitle as string | null,
                ogDescription: row.ogDescription as string | null,
                twitterCard: row.twitterCard as string | null,
                twitterSite: row.twitterSite as string | null,
                twitterCreator: row.twitterCreator as string | null,
                twitterImage: row.twitterImage as string | null,
                canonicalUrl: row.canonicalUrl as string | null,
                noIndex: Boolean(row.noIndex),
                noFollow: Boolean(row.noFollow),
                schema: row.schema as string | null,
                customMeta: row.customMeta as string | null,
                createdAt: row.seoCreatedAt as string,
                updatedAt: row.seoUpdatedAt as string,
            } : null,
        }))

        return {
            pages,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        }
    } catch (error) {
        throw error
    }
}