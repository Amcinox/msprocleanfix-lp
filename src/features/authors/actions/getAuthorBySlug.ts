'use server'

import { getRequestContext } from '@cloudflare/next-on-pages'
import { AuthorWithCount } from '../schemas'

export async function getAuthorBySlug(slug: string): Promise<AuthorWithCount | null> {
    try {
        const { env } = getRequestContext()
        const db = env.DB
        const websiteId = env.WEBSITE_ID

        if (!websiteId) {
            throw new Error('WEBSITE_ID environment variable is required')
        }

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