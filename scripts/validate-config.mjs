import fs from 'fs';
import path from 'path';

// Read config file content  
const configPath = path.join(process.cwd(), 'config.ts');
const configContent = fs.readFileSync(configPath, 'utf8');

// Simple validation - just check structure exists
const checks = [
    { name: 'name', test: () => configContent.includes('name:') },
    { name: 'description', test: () => configContent.includes('description:') },
    { name: 'imageUrl', test: () => configContent.includes('imageUrl:') },
    { name: 'version', test: () => configContent.includes('version:') },
    { name: 'category', test: () => configContent.includes('category:') }
];

console.log('🔍 Validating config.ts structure...');

let failed = false;
checks.forEach(check => {
    if (check.test()) {
        console.log(`✅ ${check.name}: Found`);
    } else {
        console.log(`❌ ${check.name}: Missing`);
        failed = true;
    }
});

if (failed) {
    console.error('❌ Config validation failed: Missing required fields');
    process.exit(1);
} else {
    console.log('✅ Config validation passed! All required fields found.');
}