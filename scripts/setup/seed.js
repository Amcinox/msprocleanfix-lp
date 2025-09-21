#!/usr/bin/env node

import { config } from 'dotenv';
import { resolve } from 'path';
import { execSync } from 'child_process';
import { writeFileSync, unlinkSync } from 'fs';

// Load environment variables
config({ path: resolve(process.cwd(), '.env.local') });
config({ path: resolve(process.cwd(), '.env') });

// Get WEBSITE_ID from environment
const WEBSITE_ID = process.env.WEBSITE_ID;
if (!WEBSITE_ID) {
    console.error('❌ WEBSITE_ID not found in environment variables');
    console.log('Please add WEBSITE_ID to your .env file');
    process.exit(1);
}

console.log(`🌱 Starting seed process for website: ${WEBSITE_ID}`);

// Import mock data
const { categories } = await import('./mock/categories.ts');
const { authors } = await import('./mock/authors.ts');
const { articles } = await import('./mock/articles.ts');

function executeWranglerCommand(sql) {
    try {
        // Write SQL to temporary file
        const tempFile = './temp-seed-command.sql';
        writeFileSync(tempFile, sql);

        // Execute with wrangler
        const result = execSync(`wrangler d1 execute usepromptly-dev --local --file=${tempFile}`, {
            encoding: 'utf8',
            stdio: 'pipe'
        });

        // Clean up temp file
        unlinkSync(tempFile);

        return result;
    } catch (error) {
        console.error('❌ Wrangler command failed:', error.message);
        throw error;
    }
}

// Clear existing data
console.log('🧹 Clearing existing data...');
executeWranglerCommand(`
DELETE FROM articles;
DELETE FROM categories; 
DELETE FROM authors;
DELETE FROM pages;
DELETE FROM seo;
`);

// Seed categories
console.log('📂 Seeding categories...');
const categoryValues = categories.map(cat =>
    `('${cat.id}', '${cat.name}', '${cat.slug}', '${cat.description || ''}', '${cat.color}', '${WEBSITE_ID}', '${cat.createdAt}', '${cat.updatedAt}', 'default', '{}')`
).join(',\n');

const categoriesSQL = `
INSERT INTO categories (id, name, slug, description, color, websiteId, createdAt, updatedAt, categoryType, customData) 
VALUES ${categoryValues};
`;

executeWranglerCommand(categoriesSQL);

// Seed authors
console.log('👥 Seeding authors...');
const authorValues = authors.map(author =>
    `('${author.id}', '${author.name}', '${author.email}', '${author.bio}', ${author.avatar ? `'${author.avatar}'` : 'NULL'}, '${author.social}', 'demo_user', '${author.createdAt}', '${author.updatedAt}', '${author.slug}', '${WEBSITE_ID}')`
).join(',\n');

const authorsSQL = `
INSERT INTO authors (id, name, email, bio, avatar, social, createdBy, createdAt, updatedAt, slug, websiteId) 
VALUES ${authorValues};
`;

executeWranglerCommand(authorsSQL);

// Seed articles
console.log('📝 Seeding articles...');
const articleValues = articles.map(article => {
    const content = article.content.replace(/'/g, "''"); // Escape single quotes
    const excerpt = article.excerpt.replace(/'/g, "''"); // Escape single quotes
    const title = article.title.replace(/'/g, "''"); // Escape single quotes

    return `('${article.id}', '${title}', '${article.slug}', '${content}', '${excerpt}', ${article.coverImage ? `'${article.coverImage}'` : 'NULL'}, '${article.status}', '${article.publishedAt}', '${WEBSITE_ID}', '${article.categoryId}', '${article.authorId}', '${article.createdAt}', '${article.updatedAt}', '${article.tags}', '${article.articleType}', '${article.customData || '{}'}')`
}).join(',\n');

const articlesSQL = `
INSERT INTO articles (id, title, slug, content, excerpt, coverImage, status, publishedAt, websiteId, categoryId, authorId, createdAt, updatedAt, tags, articleType, customData) 
VALUES ${articleValues};
`;

executeWranglerCommand(articlesSQL);

console.log('='.repeat(50));
console.log('🎉 Seed process completed successfully!');
console.log('\n📊 Summary:');
console.log(`   • ${categories.length} categories`);
console.log(`   • ${authors.length} authors`);
console.log(`   • ${articles.length} articles`);
console.log(`   • Website ID: ${WEBSITE_ID}`);