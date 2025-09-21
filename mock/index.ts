import { mockWebsiteConfig } from './config'
import { mockSeoData } from './seo'
import { mockCategories } from './categories'
import { mockAuthors } from './authors'
import { mockArticles } from './articles'
import { mockPages } from './pages'

export { mockWebsiteConfig } from './config'
export { mockSeoData } from './seo'
export { mockCategories } from './categories'
export { mockAuthors } from './authors'
export { mockArticles } from './articles'
export { mockPages } from './pages'

// Default website ID for all mock data
export const MOCK_WEBSITE_ID = 'website_001'

// Re-export all data with website context
export const mockData = {
    websiteConfig: mockWebsiteConfig,
    seo: mockSeoData,
    categories: mockCategories,
    authors: mockAuthors,
    articles: mockArticles,
    pages: mockPages,
    websiteId: MOCK_WEBSITE_ID
}