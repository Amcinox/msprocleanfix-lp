import { z } from 'zod'

// Pagination input schema (for requests)
export const paginationInputSchema = z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(12),
})

// Pagination response schema (for responses)
export const paginationSchema = z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(12),
    total: z.number().min(0),
    totalPages: z.number().min(0),
})

export type PaginationInput = z.infer<typeof paginationInputSchema>
export type Pagination = z.infer<typeof paginationSchema>

// Common date schema
export const timestampSchema = z.object({
    createdAt: z.string(),
    updatedAt: z.string(),
})

// Common filter schema
export const baseFilterSchema = z.object({
    search: z.string().optional(),
    status: z.enum(['published', 'draft', 'archived']).optional(),
})

// Website context schema
export const websiteContextSchema = z.object({
    websiteId: z.string(),
})

export type WebsiteContext = z.infer<typeof websiteContextSchema>