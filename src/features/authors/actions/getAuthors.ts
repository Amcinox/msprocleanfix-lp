'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { getAuthorsClientSchema, AuthorWithCount } from '../schemas'
import type { AuthorWithStats } from '@/services/types'

export async function getAuthors(rawParams: unknown): Promise<{
    authors: AuthorWithCount[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}> {
    try {
        const service = getUsePromptlyService()

        // Validate and provide defaults using Zod schema
        const params = getAuthorsClientSchema.parse(rawParams)
        const { page = 1, limit = 12, search } = params

        const result = await service.authors.getAuthors({
            pagination: { page, limit },
            sort: { field: 'name', direction: 'asc' },
            includeStats: true,
            search: search || undefined
        })

        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch authors')
        }

        // Map service AuthorWithStats to action AuthorWithCount
        const authors = result.data.map((author: AuthorWithStats) => ({
            id: author.id,
            name: author.name,
            slug: author.slug,
            email: author.email,
            bio: author.bio,
            avatar: author.avatar,
            social: author.socialLinks,
            websiteId: service.getConfig().websiteId,
            createdBy: '', // Not available in service data
            createdAt: author.createdAt,
            updatedAt: author.updatedAt,
            articlesCount: author.articlesCount || 0
        })) as AuthorWithCount[]

        return {
            authors,
            pagination: {
                page: result.meta?.page || page,
                limit: result.meta?.limit || limit,
                total: result.meta?.total || 0,
                totalPages: Math.ceil((result.meta?.total || 0) / limit),
            },
        }
    } catch (error) {
        throw error
    }
}