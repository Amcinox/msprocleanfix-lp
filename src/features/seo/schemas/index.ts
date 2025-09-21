import { z } from 'zod'
import { timestampSchema } from '../../shared/schemas/common'

export const seoSchema = z.object({
    id: z.string(),
    metaTitle: z.string().nullable(),
    metaDescription: z.string().nullable(),
    ogImage: z.string().nullable(),
    ogTitle: z.string().nullable(),
    ogDescription: z.string().nullable(),
    twitterCard: z.string().nullable(),
    twitterSite: z.string().nullable(),
    twitterCreator: z.string().nullable(),
    twitterImage: z.string().nullable(),
    canonicalUrl: z.string().nullable(),
    noIndex: z.boolean().default(false),
    noFollow: z.boolean().default(false),
    schema: z.string().nullable(),
    customMeta: z.string().nullable(),
}).merge(timestampSchema)

export const createSeoSchema = seoSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true
})

export const updateSeoSchema = createSeoSchema.partial()

export type Seo = z.infer<typeof seoSchema>
export type CreateSeo = z.infer<typeof createSeoSchema>
export type UpdateSeo = z.infer<typeof updateSeoSchema>