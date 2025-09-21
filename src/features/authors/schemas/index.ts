import { z } from 'zod'
import { timestampSchema, websiteContextSchema, baseFilterSchema, paginationInputSchema } from '../../shared/schemas/common'

export const authorSchema = z.object({
    id: z.string(),
    name: z.string(),
    email: z.string().nullable(),
    bio: z.string().nullable(),
    avatar: z.string().nullable(),
    social: z.string().nullable(), // JSON string for social media links
    slug: z.string(),
    createdBy: z.string(),
    websiteId: z.string(),
}).merge(timestampSchema)

export const createAuthorSchema = authorSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true
}).merge(websiteContextSchema)

export const updateAuthorSchema = createAuthorSchema.partial().omit({ websiteId: true })

export const authorFilterSchema = baseFilterSchema.extend({
    createdBy: z.string().optional(),
})

export const getAuthorsSchema = z.object({
    filters: authorFilterSchema.optional(),
    pagination: paginationInputSchema.optional(),
    sortBy: z.enum(['name', 'createdAt']).default('name'),
    sortOrder: z.enum(['asc', 'desc']).default('asc'),
}).merge(websiteContextSchema)

export const authorWithCountSchema = authorSchema.extend({
    articlesCount: z.number().default(0),
})

export const authorSocialSchema = z.object({
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    website: z.string().optional(),
    instagram: z.string().optional(),
})

export type Author = z.infer<typeof authorSchema>
export type CreateAuthor = z.infer<typeof createAuthorSchema>
export type UpdateAuthor = z.infer<typeof updateAuthorSchema>
export type AuthorFilter = z.infer<typeof authorFilterSchema>
export type GetAuthors = z.infer<typeof getAuthorsSchema>
export type AuthorWithCount = z.infer<typeof authorWithCountSchema>
export type AuthorSocial = z.infer<typeof authorSocialSchema>