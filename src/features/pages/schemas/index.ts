import { z } from 'zod'
import { timestampSchema, websiteContextSchema, baseFilterSchema, paginationInputSchema } from '../../shared/schemas/common'
import { seoSchema } from '../../seo/schemas'

export const pageSchema = z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    content: z.string().nullable(),
    excerpt: z.string().nullable(),
    status: z.enum(['published', 'draft', 'archived']),
    websiteId: z.string(),
    seoId: z.string().nullable(),
}).merge(timestampSchema)

export const createPageSchema = pageSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true
}).merge(websiteContextSchema)

export const updatePageSchema = createPageSchema.partial().omit({ websiteId: true })

export const pageFilterSchema = baseFilterSchema

export const getPagesSchema = z.object({
    filters: pageFilterSchema.optional(),
    pagination: paginationInputSchema.optional(),
    sortBy: z.enum(['title', 'createdAt', 'updatedAt']).default('title'),
    sortOrder: z.enum(['asc', 'desc']).default('asc'),
}).merge(websiteContextSchema)

export const pageWithSeoSchema = pageSchema.extend({
    seo: seoSchema.nullable(),
})

export type Page = z.infer<typeof pageSchema>
export type CreatePage = z.infer<typeof createPageSchema>
export type UpdatePage = z.infer<typeof updatePageSchema>
export type PageFilter = z.infer<typeof pageFilterSchema>
export type GetPages = z.infer<typeof getPagesSchema>
export type PageWithSeo = z.infer<typeof pageWithSeoSchema>