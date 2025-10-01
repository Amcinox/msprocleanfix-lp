# UsePromptly Service

A comprehensive service layer for content management with Cloudflare D1 and KV support.

## Installation & Setup

```typescript
import { createUsePromptlyService } from '@/services';

// Basic setup with Cloudflare bindings
const usePromptlyService = createUsePromptlyService({
  websiteId: 'your-website-id',
  d1: {
    binding: env.DB // Your Cloudflare D1 binding
  },
  kv: {
    binding: env.CACHE // Your Cloudflare KV binding (optional)
  },
  environment: 'production', // or 'development', 'staging'
  cache: {
    enabled: true,
    ttl: 300 // 5 minutes default cache
  }
});
```

## Usage Examples

### Articles Service

```typescript
// Get published articles with filtering
const articles = await usePromptlyService.articles.getArticles({
  filters: {
    status: 'published',
    categorySlug: 'technology',
    featured: true
  },
  pagination: { page: 1, limit: 10 },
  sort: { field: 'publishedAt', direction: 'desc' },
  includeRelations: true
});

// Get single article by slug
const article =
  await usePromptlyService.articles.getArticleBySlug('my-article-slug');

// Search articles
const searchResults = await usePromptlyService.articles.searchArticles(
  'react hooks',
  {
    pagination: { page: 1, limit: 5 }
  }
);

// Get related articles
const related = await usePromptlyService.articles.getRelatedArticles(
  'article-id',
  3
);

// Get featured articles
const featured = await usePromptlyService.articles.getFeaturedArticles(5);
```

### Categories Service

```typescript
// Get all categories with article counts
const categories = await usePromptlyService.categories.getCategories({
  includeStats: true,
  sort: { field: 'name', direction: 'asc' }
});

// Get category by slug
const category =
  await usePromptlyService.categories.getCategoryBySlug('technology');

// Get popular categories
const popular = await usePromptlyService.categories.getPopularCategories(10);
```

### Authors Service

```typescript
// Get all authors
const authors = await usePromptlyService.authors.getAuthors({
  includeStats: true,
  pagination: { page: 1, limit: 20 }
});

// Get author by slug
const author = await usePromptlyService.authors.getAuthorBySlug('john-doe');

// Get top authors by article count
const topAuthors = await usePromptlyService.authors.getTopAuthors(10);

// Parse social links
const socialLinks = usePromptlyService.authors.parseSocialLinks(
  author.data?.socialLinks
);
```

### Pages Service

```typescript
// Get all published pages
const pages = await usePromptlyService.pages.getPages({
  status: 'published',
  includeContent: true
});

// Get page by slug
const page = await usePromptlyService.pages.getPageBySlug('about-us');

// Get sitemap pages
const sitemapPages = await usePromptlyService.pages.getSitemapPages();
```

### Website Configuration Service

```typescript
// Get complete website config
const config = await usePromptlyService.websiteConfig.getWebsiteConfig();

// Get specific config sections
const general = await usePromptlyService.websiteConfig.getGeneralConfig();
const social = await usePromptlyService.websiteConfig.getSocialConfig();
const seoDefaults = await usePromptlyService.websiteConfig.getSeoConfig();
const features = await usePromptlyService.websiteConfig.getFeaturesConfig();

// Check if feature is enabled
const isBlogEnabled =
  await usePromptlyService.websiteConfig.isFeatureEnabled('blog');

// Update configuration
await usePromptlyService.websiteConfig.updateWebsiteConfig({
  general: {
    name: 'My Website',
    description: 'A great website'
  },
  features: {
    blog: true,
    newsletter: false
  }
});
```

### SEO Service

```typescript
// Generate article SEO metadata
const articleSEO =
  await usePromptlyService.seo.generateArticleSEO('article-id');

// Generate page SEO metadata
const pageSEO = await usePromptlyService.seo.generatePageSEO('page-id');

// Generate sitemap data
const sitemapData = await usePromptlyService.seo.generateSitemapData();

// Validate SEO metadata
const validation = usePromptlyService.seo.validateSEO({
  title: 'My Page Title',
  description: 'My page description',
  keywords: ['react', 'typescript']
});

console.log(
  'SEO Validation:',
  validation.isValid,
  validation.warnings,
  validation.errors
);
```

### Cache Management

```typescript
// Manual cache operations
await usePromptlyService.setInKV('custom-key', { data: 'value' }, 300);
const cached = await usePromptlyService.getFromKV('custom-key');
await usePromptlyService.deleteFromKV('custom-key');

// Cache with fetcher function
const result = await usePromptlyService.getOrSetCache(
  'expensive-operation',
  async () => {
    // Expensive operation
    return await performExpensiveOperation();
  },
  600 // 10 minute cache
);

// Invalidate specific caches
await usePromptlyService.articles.invalidateArticleCache('article-slug');
await usePromptlyService.categories.invalidateCategoryCache();
await usePromptlyService.websiteConfig.invalidateConfigCache();
```

### Health Check

```typescript
const health = await usePromptlyService.healthCheck();
console.log('Service Health:', health.data?.status, health.data?.services);
```

## Advanced Filtering Examples

### Complex Article Filtering

```typescript
const complexQuery = await usePromptlyService.articles.getArticles({
  filters: {
    status: 'published',
    categorySlug: 'technology',
    authorSlug: 'john-doe',
    featured: true,
    publishedAfter: '2024-01-01',
    publishedBefore: '2024-12-31',
    search: 'react hooks',
    tag: 'frontend'
  },
  pagination: { page: 1, limit: 20 },
  sort: { field: 'publishedAt', direction: 'desc' },
  includeRelations: true
});
```

### Error Handling

```typescript
const result = await usePromptlyService.articles.getArticles();

if (!result.success) {
  console.error('Error:', result.error);
  return;
}

// Safe to use result.data
const articles = result.data;
console.log(`Found ${result.meta?.total} articles`);
```

## Integration with Next.js

### Using in Server Actions

```typescript
// app/actions/articles.ts
import { createUsePromptlyService } from '@/services';

export async function getPublishedArticles() {
  const service = createUsePromptlyService({
    websiteId: process.env.WEBSITE_ID!,
    d1: { binding: env.DB },
    kv: { binding: env.CACHE }
  });

  return await service.articles.getArticles({
    filters: { status: 'published' },
    includeRelations: true
  });
}
```

### Using in API Routes

```typescript
// app/api/articles/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createUsePromptlyService } from '@/services';

export async function GET(request: NextRequest) {
  const service = createUsePromptlyService({
    websiteId: 'your-website-id',
    d1: { binding: process.env.DATABASE_URL }
  });

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const category = searchParams.get('category');

  const result = await service.articles.getArticles({
    filters: category ? { categorySlug: category } : {},
    pagination: { page, limit: 10 }
  });

  if (!result.success) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json({
    articles: result.data,
    meta: result.meta
  });
}
```

## Environment Configuration

```typescript
// For different environments
const config = {
  development: {
    websiteId: 'dev-website',
    cache: { enabled: false }
  },
  production: {
    websiteId: 'prod-website',
    cache: { enabled: true, ttl: 600 }
  }
};

const service = createUsePromptlyService({
  ...config[process.env.NODE_ENV as keyof typeof config],
  d1: { binding: env.DB },
  kv: { binding: env.CACHE }
});
```

This service provides a clean, type-safe interface for all your content management needs while supporting caching, filtering, and Cloudflare-native technologies!
