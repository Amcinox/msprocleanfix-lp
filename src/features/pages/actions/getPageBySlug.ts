'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { z } from 'zod'
import { PageWithSeo } from '../schemas'

const getPageBySlugSchema = z.string().min(1, 'Slug is required')

export async function getPageBySlug(rawSlug: unknown): Promise<PageWithSeo | null> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        // Validate slug parameter
        const slug = getPageBySlugSchema.parse(rawSlug)

        const query = `
      SELECT 
        p.*,
        s.id as seoId, s.metaTitle, s.metaDescription, s.ogImage, s.ogTitle, s.ogDescription,
        s.twitterCard, s.twitterSite, s.twitterCreator, s.twitterImage, s.canonicalUrl,
        s.noIndex, s.noFollow, s.schema, s.customMeta,
        s.createdAt as seoCreatedAt, s.updatedAt as seoUpdatedAt
      FROM pages p
      LEFT JOIN seo s ON p.seoId = s.id
      WHERE p.slug = ? AND p.websiteId = ? AND p.status = 'published'
    `

        const result = await db.prepare(query)
            .bind(slug, websiteId)
            .first()

        if (!result) return null

        const page: PageWithSeo = {
            id: result.id as string,
            title: result.title as string,
            slug: result.slug as string,
            content: result.content as string | null,
            excerpt: result.excerpt as string | null,
            status: result.status as 'published' | 'draft' | 'archived',
            websiteId: result.websiteId as string,
            seoId: result.seoId as string | null,
            createdAt: result.createdAt as string,
            updatedAt: result.updatedAt as string,
            seo: result.seoId ? {
                id: result.seoId as string,
                metaTitle: result.metaTitle as string | null,
                metaDescription: result.metaDescription as string | null,
                ogImage: result.ogImage as string | null,
                ogTitle: result.ogTitle as string | null,
                ogDescription: result.ogDescription as string | null,
                twitterCard: result.twitterCard as string | null,
                twitterSite: result.twitterSite as string | null,
                twitterCreator: result.twitterCreator as string | null,
                twitterImage: result.twitterImage as string | null,
                canonicalUrl: result.canonicalUrl as string | null,
                noIndex: Boolean(result.noIndex),
                noFollow: Boolean(result.noFollow),
                schema: result.schema as string | null,
                customMeta: result.customMeta as string | null,
                createdAt: result.seoCreatedAt as string,
                updatedAt: result.seoUpdatedAt as string,
            } : null,
        }

        return page
    } catch (error) {
        throw error
    }
}