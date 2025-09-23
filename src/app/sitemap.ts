import { MetadataRoute } from 'next'
import { getAbsoluteUrl, Paths } from '@/routes/paths'

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes = [
        {
            url: Paths.home.root,
            changeFrequency: 'daily' as const,
            priority: 1.0,
        },
        {
            url: Paths.authors.list,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        },
        {
            url: Paths.articles.list,
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
        {
            url: Paths.categories.list,
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        },
    ]

    return staticRoutes.map(route => ({
        url: getAbsoluteUrl(route.url),
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }))
} 