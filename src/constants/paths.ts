/**
 * Application routes and path utilities
 * Centralized place to manage all application paths
 */

export const PATHS = {
    HOME: '/',
    AUTHORS: {
        LIST: '/authors',
        DETAIL: (slug: string) => `/authors/${slug}`,
    },
    ARTICLES: {
        LIST: '/articles',
        DETAIL: (slug: string) => `/articles/${slug}`,
    },
    CATEGORIES: {
        LIST: '/categories',
        DETAIL: (slug: string) => `/categories/${slug}`,
    },
    PAGE: (slug: string) => `/${slug}`,
} as const

/**
 * Get absolute URL for any path
 * Dynamically determines the base URL from request headers to support multiple domains
 */
export function getAbsoluteUrl(path: string): string {
    // Handle already absolute URLs
    if (path.startsWith('http')) {
        return path
    }

    // Server-side: get from headers
    if (typeof window === 'undefined') {
        try {
            const { headers } = require('next/headers')
            const headersList = headers()
            const host = headersList.get('host')
            const protocol = headersList.get('x-forwarded-proto') || 'http'
            return `${protocol}://${host}${path}`
        } catch {
            return `http://localhost:3000${path}`
        }
    }

    // Client-side: use window.location
    return `${window.location.origin}${path}`
}