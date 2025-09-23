const ROOTS = {
    AUTH: "/",
    ROOT: "/",
    DASHBOARD: "/dashboard",
};

const Paths = {
    home: {
        root: ROOTS.ROOT,
    },
    // Content paths
    authors: {
        list: '/authors',
        detail: (slug: string) => `/authors/${slug}`,
    },
    articles: {
        list: '/articles',
        detail: (slug: string) => `/articles/${slug}`,
    },
    categories: {
        list: '/categories',
        detail: (slug: string) => `/categories/${slug}`,
    },
    page: (slug: string) => `/${slug}`,
};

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

export { Paths, ROOTS };
