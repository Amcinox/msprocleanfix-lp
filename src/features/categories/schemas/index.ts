import { z } from 'zod'
import { timestampSchema, websiteContextSchema, baseFilterSchema, paginationInputSchema } from '../../shared/schemas/common'

export const categorySchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    description: z.string().nullable(),
    color: z.string().nullable(),
    image: z.string().nullable(),
    categoryType: z.string().default('default'),
    customData: z.string().nullable(),
    websiteId: z.string(),
}).merge(timestampSchema)

export const createCategorySchema = categorySchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true
}).merge(websiteContextSchema)

export const updateCategorySchema = createCategorySchema.partial().omit({ websiteId: true })

export const categoryFilterSchema = baseFilterSchema.extend({
    categoryType: z.string().optional(),
})

export const getCategoriesSchema = z.object({
    filters: categoryFilterSchema.optional(),
    pagination: paginationInputSchema.optional(),
    sortBy: z.enum(['name', 'createdAt']).default('name'),
    sortOrder: z.enum(['asc', 'desc']).default('asc'),
}).merge(websiteContextSchema)

// Client-side schema without websiteId (server gets it from environment)
export const getCategoriesClientSchema = z.object({
    filters: categoryFilterSchema.optional(),
    pagination: paginationInputSchema.optional(),
    sortBy: z.enum(['name', 'createdAt']).default('name'),
    sortOrder: z.enum(['asc', 'desc']).default('asc'),
})

export const categoryWithCountSchema = categorySchema.extend({
    articlesCount: z.number().default(0),
})

export type Category = z.infer<typeof categorySchema>
export type CreateCategory = z.infer<typeof createCategorySchema>
export type UpdateCategory = z.infer<typeof updateCategorySchema>
export type CategoryFilter = z.infer<typeof categoryFilterSchema>
export type GetCategories = z.infer<typeof getCategoriesSchema>
export type GetCategoriesClient = z.infer<typeof getCategoriesClientSchema>
export type CategoryWithCount = z.infer<typeof categoryWithCountSchema>