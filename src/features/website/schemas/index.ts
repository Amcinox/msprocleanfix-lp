import { z } from 'zod'

// Website configuration schema - simplified to only include requested fields
export const websiteConfigSchema = z.object({
    seo: z.object({
        title: z.string(),
        description: z.string(),
        keywords: z.array(z.string()),
        ogType: z.string().default('website'),
        ogImage: z.string().optional(),
        twitterCard: z.string().default('summary_large_image'),
    }),
    general: z.object({
        name: z.string(),
        title: z.string(),
        description: z.string(),
        favicon: z.string().default('/favicon.ico'),
        logo: z.object({
            title: z.string(),
            subtitle: z.string().optional(),
            imageUrl: z.string().optional(),
        }),
    }),
    theme: z.object({
        primary: z.string(),
        secondary: z.string(),
        accent: z.string(),
        background: z.string(),
        surface: z.string(),
        text: z.object({
            primary: z.string(),
            secondary: z.string(),
            muted: z.string(),
        }),
        border: z.string(),
        success: z.string(),
        warning: z.string(),
        error: z.string(),
    }),
    navigation: z.object({
        headerNavigation: z.array(z.object({
            label: z.string(),
            url: z.string(),
            type: z.enum(['internal', 'external']),
            target: z.string().default('_self'),
            order: z.number(),
        })),
        footerNavigation: z.array(z.object({
            label: z.string(),
            url: z.string(),
            type: z.enum(['internal', 'external']),
            target: z.string().default('_self'),
            order: z.number(),
        })),
    }),
    social: z.object({
        platforms: z.array(z.object({
            platform: z.string(),
            url: z.string(),
            icon: z.string(),
        })),
    }),
})

export const getWebsiteConfigSchema = z.object({
    websiteId: z.string(),
})

export type WebsiteConfig = z.infer<typeof websiteConfigSchema>
export type GetWebsiteConfig = z.infer<typeof getWebsiteConfigSchema>