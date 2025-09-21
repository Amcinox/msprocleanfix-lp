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

export const getPagesClientSchema = z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(10),
    sortBy: z.enum(['title', 'createdAt', 'updatedAt']).default('title'),
    sortOrder: z.enum(['asc', 'desc']).default('asc'),
    search: z.string().optional(),
})

export const getPageBySlugSchema = z.object({
    slug: z.string(),
    websiteId: z.string(),
})

export const getPageBySlugClientSchema = z.object({
    slug: z.string(),
})

export const pageWithSeoSchema = pageSchema.extend({
    seo: seoSchema.nullable(),
})

export type Page = z.infer<typeof pageSchema>
export type CreatePage = z.infer<typeof createPageSchema>
export type UpdatePage = z.infer<typeof updatePageSchema>
export type PageFilter = z.infer<typeof pageFilterSchema>
export type GetPages = z.infer<typeof getPagesSchema>
export type GetPagesClient = z.infer<typeof getPagesClientSchema>
export type GetPageBySlug = z.infer<typeof getPageBySlugSchema>
export type GetPageBySlugClient = z.infer<typeof getPageBySlugClientSchema>
export type PageWithSeo = z.infer<typeof pageWithSeoSchema>