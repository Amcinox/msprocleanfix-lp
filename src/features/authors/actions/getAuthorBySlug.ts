'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { AuthorWithCount } from '../schemas'
import type { AuthorWithStats } from '@/services/types'

export async function getAuthorBySlug(rawSlug: unknown): Promise<AuthorWithCount | null> {
    try {
        const service = getUsePromptlyService()

        // Service handles validation and returns typed data directly or throws error
        const author = await service.authors.getAuthorBySlug(rawSlug)

        if (!author) {
            return null
        }

        // Map service AuthorWithStats to action AuthorWithCount
        const authorWithStats: AuthorWithStats = author
        return {
            id: authorWithStats.id,
            name: authorWithStats.name,
            slug: authorWithStats.slug,
            email: authorWithStats.email,
            bio: authorWithStats.bio,
            avatar: authorWithStats.avatar,
            social: authorWithStats.socialLinks,
            websiteId: service.getConfig().websiteId,
            createdBy: '', // Not available in service data
            createdAt: authorWithStats.createdAt,
            updatedAt: authorWithStats.updatedAt,
            articlesCount: authorWithStats.articlesCount || 0
        } as AuthorWithCount

    } catch (error) {
        throw error
    }
}