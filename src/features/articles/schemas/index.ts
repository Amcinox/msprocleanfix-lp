import { z } from 'zod'
import { timestampSchema, websiteContextSchema, baseFilterSchema, paginationInputSchema } from '../../shared/schemas/common'
import { seoSchema } from '../../seo/schemas'
import { categorySchema } from '../../categories/schemas'
import { authorSchema } from '../../authors/schemas'

export const articleSchema = z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    content: z.string().nullable(),
    excerpt: z.string().nullable(),
    coverImage: z.string().nullable(),
    status: z.enum(['published', 'draft', 'scheduled', 'archived']),
    publishedAt: z.string().nullable(),
    scheduledAt: z.string().nullable(),
    websiteId: z.string(),
    categoryId: z.string().nullable(),
    authorId: z.string().nullable(),
    tags: z.string().nullable(), // JSON string for tags array
    seoId: z.string().nullable(),
    articleType: z.string(),
    customData: z.string().nullable(), // JSON string for custom data
}).merge(timestampSchema)

export const createArticleSchema = articleSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true
}).merge(websiteContextSchema)

export const updateArticleSchema = createArticleSchema.partial().omit({ websiteId: true })

export const articleFilterSchema = baseFilterSchema.extend({
    categoryId: z.string().optional(),
    categorySlug: z.string().optional(),
    authorId: z.string().optional(),
    authorSlug: z.string().optional(),
    articleType: z.string().optional(),
    tags: z.array(z.string()).optional(),
    publishedAfter: z.string().optional(),
    publishedBefore: z.string().optional(),
})

export const getArticlesSchema = z.object({
    filters: articleFilterSchema.optional(),
    pagination: paginationInputSchema.optional(),
    sortBy: z.enum(['publishedAt', 'createdAt', 'title']).default('publishedAt'),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

export const getArticlesClientSchema = z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(10),
    sortBy: z.enum(['publishedAt', 'createdAt', 'title']).default('publishedAt'),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
    categorySlug: z.string().optional(),
    authorSlug: z.string().optional(),
    search: z.string().optional(),
    tags: z.array(z.string()).optional(),
    publishedAfter: z.string().optional(),
    publishedBefore: z.string().optional(),
})

export const articleWithRelationsSchema = articleSchema.extend({
    seo: seoSchema.nullable(),
    category: categorySchema.nullable(),
    author: authorSchema.nullable(),
    parsedTags: z.array(z.string()).default([]),
    readingTime: z.number().optional(),
})

export const articleListItemSchema = articleSchema.pick({
    id: true,
    title: true,
    slug: true,
    excerpt: true,
    coverImage: true,
    status: true,
    publishedAt: true,
    categoryId: true,
    authorId: true,
    tags: true,
}).extend({
    category: categorySchema.pick({
        id: true,
        name: true,
        slug: true,
        color: true,
    }).nullable(),
    author: authorSchema.pick({
        id: true,
        name: true,
        slug: true,
        avatar: true,
    }).nullable(),
    parsedTags: z.array(z.string()).default([]),
    readingTime: z.number().optional(),
})

export type Article = z.infer<typeof articleSchema>
export type CreateArticle = z.infer<typeof createArticleSchema>
export type UpdateArticle = z.infer<typeof updateArticleSchema>
export type ArticleFilter = z.infer<typeof articleFilterSchema>
export type GetArticles = z.infer<typeof getArticlesSchema>
export type GetArticlesClient = z.infer<typeof getArticlesClientSchema>
export type ArticleWithRelations = z.infer<typeof articleWithRelationsSchema>
export type ArticleListItem = z.infer<typeof articleListItemSchema>