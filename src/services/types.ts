// Common types for UsePromptly Service

export interface UsePromptlyConfig {
  websiteId: string
  d1?: {
    binding?: any // Cloudflare D1 binding
    connectionString?: string // Alternative connection
  }
  kv?: {
    binding?: any // Cloudflare KV binding
    namespace?: string // KV namespace
  }
  environment?: 'development' | 'production' | 'staging'
  cache?: {
    enabled: boolean
    ttl: number // seconds
  }
}

export interface PaginationOptions {
  page?: number
  limit?: number
  offset?: number
}

export interface SortOptions {
  field: string
  direction: 'asc' | 'desc'
}

export interface FilterOptions {
  [key: string]: any
}

export interface ServiceResponse<T> {
  data: T
  success: boolean
  error?: string
  meta?: {
    total?: number
    page?: number
    limit?: number
    hasMore?: boolean
  }
}

// Article types
export interface ArticleFilters extends FilterOptions {
  status?: 'draft' | 'published' | 'archived'
  categoryId?: string
  categorySlug?: string
  authorId?: string
  authorSlug?: string
  tag?: string
  publishedAfter?: string
  publishedBefore?: string
  search?: string
  featured?: boolean
}

export interface ArticleWithRelations {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  coverImage: string | null
  status: 'draft' | 'published' | 'archived'
  featured: boolean
  readingTime: number | null
  tags: string | null
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  categoryId: string | null
  authorId: string | null
  seoId: string | null
  
  // Relations
  author?: {
    id: string
    name: string
    slug: string
    email: string | null
    bio: string | null
    avatar: string | null
  } | null
  
  category?: {
    id: string
    name: string
    slug: string
    description: string | null
    color: string | null
  } | null
  
  seo?: {
    id: string
    metaTitle: string | null
    metaDescription: string | null
    ogImage: string | null
    ogTitle: string | null
    ogDescription: string | null
    twitterCard: string | null
    twitterSite: string | null
    twitterCreator: string | null
    twitterImage: string | null
    canonicalUrl: string | null
    noIndex: boolean
    noFollow: boolean
    schema: string | null
    customMeta: string | null
  } | null
}

// Category types
export interface CategoryWithStats {
  id: string
  name: string
  slug: string
  description: string | null
  color: string | null
  createdAt: string
  updatedAt: string
  articlesCount?: number
}

// Author types
export interface AuthorWithStats {
  id: string
  name: string
  slug: string
  email: string | null
  bio: string | null
  avatar: string | null
  socialLinks: string | null
  createdAt: string
  updatedAt: string
  articlesCount?: number
}

// Page types
export interface PageWithSeo {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  status: 'draft' | 'published'
  createdAt: string
  updatedAt: string
  seoId: string | null
  
  seo?: {
    id: string
    metaTitle: string | null
    metaDescription: string | null
    ogImage: string | null
    ogTitle: string | null
    ogDescription: string | null
    twitterCard: string | null
    twitterSite: string | null
    twitterCreator: string | null
    twitterImage: string | null
    canonicalUrl: string | null
    noIndex: boolean
    noFollow: boolean
    schema: string | null
    customMeta: string | null
  } | null
}

// Website config types
export interface WebsiteConfig {
  general?: {
    name?: string
    description?: string
    url?: string
    logo?: {
      imageUrl?: string
      altText?: string
    }
    favicon?: {
      imageUrl?: string
    }
  }
  social?: {
    twitter?: string
    facebook?: string
    instagram?: string
    linkedin?: string
    github?: string
    youtube?: string
  }
  analytics?: {
    googleAnalyticsId?: string
    facebookPixelId?: string
    twitterPixelId?: string
  }
  seo?: {
    defaultMetaTitle?: string
    defaultMetaDescription?: string
    defaultOgImage?: string
    twitterSite?: string
    twitterCreator?: string
  }
  features?: {
    blog?: boolean
    newsletter?: boolean
    comments?: boolean
    search?: boolean
  }
  theme?: {
    primaryColor?: string
    secondaryColor?: string
    fontFamily?: string
  }
}