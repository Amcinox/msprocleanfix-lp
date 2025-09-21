#!/usr/bin/env node

import { config } from 'dotenv';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Load environment variables
config({ path: resolve(process.cwd(), '.env.local') });
config({ path: resolve(process.cwd(), '.env') });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Get WEBSITE_ID from environment
const WEBSITE_ID = process.env.WEBSITE_ID;
if (!WEBSITE_ID) {
    console.error('❌ WEBSITE_ID not found in environment variables');
    console.log('Please add WEBSITE_ID to your .env file');
    process.exit(1);
}

console.log(`🌱 Starting seed process for website: ${WEBSITE_ID}`);

// Import mock data
const { websiteConfig } = await import('./mock/config.ts');
const { categories, categorySeoData } = await import('./mock/categories.ts');
const { authors, authorSeoData } = await import('./mock/authors.ts');
const { articles, articleSeoData } = await import('./mock/articles.ts');
const { pages, pageSeoData } = await import('./mock/pages.ts');

// Simulated D1 Database operations
class MockD1 {
    constructor(websiteId) {
        this.websiteId = websiteId;
        this.data = new Map();
    }

    async execute(query, params = []) {
        console.log(`📊 D1 Query: ${query.substring(0, 100)}...`);

        if (query.includes('INSERT INTO')) {
            const tableName = query.match(/INSERT INTO (\w+)/)[1];
            if (!this.data.has(tableName)) {
                this.data.set(tableName, []);
            }

            // For INSERT operations, we'll just store the data
            this.data.get(tableName).push({
                websiteId: this.websiteId,
                ...params[0], // Assume first param is the data object
                createdAt: new Date().toISOString()
            });

            return {
                success: true,
                meta: { changes: 1, last_row_id: Math.floor(Math.random() * 1000) }
            };
        }

        return { success: true, results: [] };
    }

    async batch(statements) {
        console.log(`📊 D1 Batch: ${statements.length} statements`);
        const results = [];

        for (const stmt of statements) {
            const result = await this.execute(stmt.query, stmt.params);
            results.push(result);
        }

        return results;
    }

    getStoredData() {
        return Object.fromEntries(this.data);
    }
}

// Simulated KV operations
class MockKV {
    constructor(websiteId) {
        this.websiteId = websiteId;
        this.data = new Map();
    }

    async put(key, value, options = {}) {
        const fullKey = `${this.websiteId}:${key}`;
        console.log(`🗄️  KV PUT: ${fullKey}`);

        this.data.set(fullKey, {
            value: typeof value === 'string' ? value : JSON.stringify(value),
            metadata: options.metadata || null,
            expirationTtl: options.expirationTtl || null,
            storedAt: new Date().toISOString()
        });

        return Promise.resolve();
    }

    async get(key, type = 'text') {
        const fullKey = `${this.websiteId}:${key}`;
        const stored = this.data.get(fullKey);

        if (!stored) return null;

        if (type === 'json') {
            return JSON.parse(stored.value);
        }

        return stored.value;
    }

    getStoredData() {
        return Object.fromEntries(this.data);
    }
}

// Initialize mock services
const d1 = new MockD1(WEBSITE_ID);
const kv = new MockKV(WEBSITE_ID);

// Seed functions
async function seedConfig() {
    console.log('🔧 Seeding website configuration...');

    try {
        // Store config in KV with the proper key format
        await kv.put('configuration', websiteConfig, {
            metadata: { type: 'website_config', version: '1.0' }
        });

        console.log('✅ Website configuration seeded successfully');
    } catch (error) {
        console.error('❌ Error seeding config:', error.message);
    }
}

async function seedCategories() {
    console.log('📂 Seeding categories...');

    try {
        // Seed categories
        const categoryStatements = categories.map(category => ({
            query: `
        INSERT INTO categories (
          id, website_id, name, slug, description, color, image, 
          seo_id, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...category,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(categoryStatements);

        // Seed category SEO data
        const seoStatements = categorySeoData.map(seo => ({
            query: `
        INSERT INTO seo (
          id, website_id, meta_title, meta_description, og_image, og_title, 
          og_description, twitter_card, canonical_url, keywords, no_index, 
          no_follow, schema, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...seo,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(seoStatements);

        console.log(`✅ ${categories.length} categories seeded successfully`);
    } catch (error) {
        console.error('❌ Error seeding categories:', error.message);
    }
}

async function seedAuthors() {
    console.log('👥 Seeding authors...');

    try {
        // Seed authors
        const authorStatements = authors.map(author => ({
            query: `
        INSERT INTO authors (
          id, website_id, name, email, username, bio, avatar, social, 
          seo_id, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...author,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(authorStatements);

        // Seed author SEO data
        const seoStatements = authorSeoData.map(seo => ({
            query: `
        INSERT INTO seo (
          id, website_id, meta_title, meta_description, og_image, og_title, 
          og_description, twitter_card, canonical_url, keywords, no_index, 
          no_follow, schema, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...seo,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(seoStatements);

        console.log(`✅ ${authors.length} authors seeded successfully`);
    } catch (error) {
        console.error('❌ Error seeding authors:', error.message);
    }
}

async function seedArticles() {
    console.log('📝 Seeding articles...');

    try {
        // Seed articles
        const articleStatements = articles.map(article => ({
            query: `
        INSERT INTO articles (
          id, website_id, title, slug, content, excerpt, cover_image, 
          status, published_at, scheduled_at, category_id, author_id, 
          tags, seo_id, article_type, custom_data, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...article,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(articleStatements);

        // Seed article SEO data
        const seoStatements = articleSeoData.map(seo => ({
            query: `
        INSERT INTO seo (
          id, website_id, meta_title, meta_description, og_image, og_title, 
          og_description, twitter_card, canonical_url, keywords, no_index, 
          no_follow, schema, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...seo,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(seoStatements);

        console.log(`✅ ${articles.length} articles seeded successfully`);
    } catch (error) {
        console.error('❌ Error seeding articles:', error.message);
    }
}

async function seedPages() {
    console.log('📄 Seeding pages...');

    try {
        // Seed pages
        const pageStatements = pages.map(page => ({
            query: `
        INSERT INTO pages (
          id, website_id, title, slug, content, excerpt, featured_image, 
          status, published_at, scheduled_at, seo_id, page_type, 
          custom_data, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...page,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(pageStatements);

        // Seed page SEO data
        const seoStatements = pageSeoData.map(seo => ({
            query: `
        INSERT INTO seo (
          id, website_id, meta_title, meta_description, og_image, og_title, 
          og_description, twitter_card, canonical_url, keywords, no_index, 
          no_follow, schema, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            params: [{
                ...seo,
                website_id: WEBSITE_ID
            }]
        }));

        await d1.batch(seoStatements);

        console.log(`✅ ${pages.length} pages seeded successfully`);
    } catch (error) {
        console.error('❌ Error seeding pages:', error.message);
    }
}

// Main seed function
async function seed() {
    console.log(' Starting seed process...');
    console.log(`📍 Target Website ID: ${WEBSITE_ID}`);
    console.log('='.repeat(50));

    try {
        await seedConfig();
        await seedCategories();
        await seedAuthors();
        await seedArticles();
        await seedPages();

        console.log('='.repeat(50));
        console.log('🎉 Seed process completed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   • ${categories.length} categories`);
        console.log(`   • ${authors.length} authors`);
        console.log(`   • ${articles.length} articles`);
        console.log(`   • ${pages.length} pages`);
        console.log(`   • Configuration stored in KV`);

        // Show stored data summary (for development)
        if (process.env.NODE_ENV === 'development') {
            console.log('\n🔍 Development Info:');
            console.log('D1 Tables:', Object.keys(d1.getStoredData()));
            console.log('KV Keys:', Object.keys(kv.getStoredData()).length);
        }

    } catch (error) {
        console.error('💥 Seed process failed:', error.message);
        console.error(error.stack);
        process.exit(1);
    }
}

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n⚠️  Seed process interrupted');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n⚠️  Seed process terminated');
    process.exit(0);
});

// Run the seed process
seed().catch(error => {
    console.error('💥 Unhandled error:', error);
    process.exit(1);
});