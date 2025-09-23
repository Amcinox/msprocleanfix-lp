'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { z } from 'zod'
import { AuthorWithCount } from '../schemas'

const getAuthorBySlugSchema = z.string().min(1, 'Slug is required')

export async function getAuthorBySlug(rawSlug: unknown): Promise<AuthorWithCount | null> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

        // Validate slug parameter
        const slug = getAuthorBySlugSchema.parse(rawSlug)

        const query = `
      SELECT 
        a.*,
        COUNT(ar.id) as articlesCount
      FROM authors a
      LEFT JOIN articles ar ON a.id = ar.authorId AND ar.websiteId = ? AND ar.status = 'published'
      WHERE a.slug = ? AND a.websiteId = ?
      GROUP BY a.id
    `

        const result = await db.prepare(query)
            .bind(websiteId, slug, websiteId)
            .first()

        if (!result) return null

        return {
            ...result,
            articlesCount: parseInt(String(result.articlesCount)) || 0,
        } as AuthorWithCount
    } catch (error) {
        throw error
    }
}