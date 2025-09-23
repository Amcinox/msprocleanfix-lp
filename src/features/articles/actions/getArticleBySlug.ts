'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { z } from 'zod'
import { ArticleWithRelations } from '../schemas'
import { calculateReadingTime } from './utils'

const getArticleBySlugSchema = z.string().min(1, 'Slug is required')

export async function getArticleBySlug(rawSlug: unknown): Promise<ArticleWithRelations | null> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        // Validate slug parameter
        const slug = getArticleBySlugSchema.parse(rawSlug)

        const query = `
      SELECT 
        a.*,
        c.id as categoryId, c.name as categoryName, c.slug as categorySlug, 
        c.description as categoryDescription, c.color as categoryColor, c.image as categoryImage,
        c.categoryType, c.customData as categoryCustomData, c.websiteId as categoryWebsiteId,
        c.createdAt as categoryCreatedAt, c.updatedAt as categoryUpdatedAt,
        au.id as authorId, au.name as authorName, au.email as authorEmail,
        au.bio as authorBio, au.avatar as authorAvatar, au.social as authorSocial,
        au.slug as authorSlug, au.createdBy as authorCreatedBy, au.websiteId as authorWebsiteId,
        au.createdAt as authorCreatedAt, au.updatedAt as authorUpdatedAt,
        s.id as seoId, s.metaTitle, s.metaDescription, s.ogImage, s.ogTitle, s.ogDescription,
        s.twitterCard, s.twitterSite, s.twitterCreator, s.twitterImage, s.canonicalUrl,
        s.noIndex, s.noFollow, s.schema, s.customMeta,
        s.createdAt as seoCreatedAt, s.updatedAt as seoUpdatedAt
      FROM articles a
      LEFT JOIN categories c ON a.categoryId = c.id
      LEFT JOIN authors au ON a.authorId = au.id
      LEFT JOIN seo s ON a.seoId = s.id
      WHERE a.slug = ? AND a.websiteId = ? AND a.status = 'published'
    `

        const result = await db.prepare(query)
            .bind(slug, websiteId)
            .first()

        if (!result) return null

        const article: ArticleWithRelations = {
            id: result.id as string,
            title: result.title as string,
            slug: result.slug as string,
            content: result.content as string | null,
            excerpt: result.excerpt as string | null,
            coverImage: result.coverImage as string | null,
            status: result.status as 'published' | 'draft' | 'archived' | 'scheduled',
            publishedAt: result.publishedAt as string | null,
            scheduledAt: result.scheduledAt as string | null,
            websiteId: result.websiteId as string,
            categoryId: result.categoryId as string | null,
            authorId: result.authorId as string | null,
            tags: result.tags as string | null,
            seoId: result.seoId as string | null,
            articleType: result.articleType as string,
            customData: result.customData as string | null,
            createdAt: result.createdAt as string,
            updatedAt: result.updatedAt as string,
            category: result.categoryId ? {
                id: result.categoryId as string,
                name: result.categoryName as string,
                slug: result.categorySlug as string,
                description: result.categoryDescription as string | null,
                color: result.categoryColor as string | null,
                image: result.categoryImage as string | null,
                categoryType: result.categoryType as string,
                customData: result.categoryCustomData as string | null,
                websiteId: result.categoryWebsiteId as string,
                createdAt: result.categoryCreatedAt as string,
                updatedAt: result.categoryUpdatedAt as string,
            } : null,
            author: result.authorId ? {
                id: result.authorId as string,
                name: result.authorName as string,
                email: result.authorEmail as string | null,
                bio: result.authorBio as string | null,
                avatar: result.authorAvatar as string | null,
                social: result.authorSocial as string | null,
                slug: result.authorSlug as string,
                createdBy: result.authorCreatedBy as string,
                websiteId: result.authorWebsiteId as string,
                createdAt: result.authorCreatedAt as string,
                updatedAt: result.authorUpdatedAt as string,
            } : null,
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
            parsedTags: result.tags ? JSON.parse(String(result.tags)) : [],
            readingTime: result.content ? calculateReadingTime(String(result.content)) : undefined,
        }

        return article
    } catch (error) {
        throw error
    }
}