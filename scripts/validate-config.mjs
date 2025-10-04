import { z } from 'zod';
import fs from 'fs';
import path from 'path';

// Define comprehensive Zod schema based on your SaaS config structure
const AdsConfigSchema = z.object({
    layoutStructure: z.object({
        pages: z.record(z.any())
    }),
    adTypes: z.array(z.object({
        type: z.string(),
        name: z.string(),
        description: z.string(),
        commonSizes: z.array(z.string()),
        placement: z.string()
    })),
    responsiveBreakpoints: z.object({
        mobile: z.string(),
        tablet: z.string(),
        desktop: z.string()
    })
});

const DefaultJsonConfigSchema = z.object({
    general: z.object({
        name: z.string(),
        title: z.string(),
        description: z.string(),
        favicon: z.string(),
        logo: z.object({
            title: z.string(),
            subtitle: z.string().optional(),
            imageUrl: z.string()
        })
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
            muted: z.string()
        }),
        border: z.string(),
        success: z.string(),
        warning: z.string(),
        error: z.string()
    }),
    navigation: z.object({
        headerNavigation: z.array(z.any()),
        footerNavigation: z.array(z.any())
    }),
    socialMedia: z.object({
        platforms: z.array(z.object({
            platform: z.string(),
            url: z.string(),
            icon: z.string()
        }))
    }),
    seo: z.object({
        title: z.string(),
        description: z.string(),
        keywords: z.array(z.string()),
        ogImage: z.string(),
        ogType: z.string().optional(),
        twitterCard: z.string().optional()
    }),
    contact: z.object({
        email: z.string().email(),
        phone: z.string().optional(),
        address: z.string().optional()
    }),
    landingPage: z.any().optional(),
    analytics: z.record(z.any()).optional(),
    legal: z.object({
        privacyPolicyUrl: z.string(),
        termsOfServiceUrl: z.string()
    }),
    homeSections: z.record(z.any())
});

const CategoryTypeSchema = z.object({
    type: z.string(),
    name: z.string(),
    description: z.string(),
    schema: z.record(z.any()),
    formConfig: z.object({
        fields: z.array(z.any())
    })
});

const ArticleTypeSchema = z.object({
    type: z.string(),
    name: z.string(),
    description: z.string(),
    isDefault: z.boolean().optional(),
    customPrompt: z.string().optional(),
    schema: z.record(z.any()),
    formConfig: z.object({
        fields: z.array(z.any()),
        sections: z.array(z.any())
    })
});

const ConfigFormConfigSchema = z.object({
    fields: z.array(z.object({
        name: z.string(),
        label: z.string(),
        type: z.enum(['text', 'textarea', 'number', 'boolean', 'select', 'color', 'email', 'array', 'object', 'json', 'checkbox']),
        required: z.boolean(),
        placeholder: z.string().optional(),
        description: z.string().optional(),
        defaultValue: z.any().optional(),
        min: z.number().optional(),
        max: z.number().optional(),
        options: z.array(z.object({
            value: z.union([z.string(), z.number()]),
            label: z.string()
        })).optional(),
        arrayConfig: z.any().optional(),
        objectConfig: z.any().optional()
    })),
    sections: z.array(z.object({
        title: z.string(),
        description: z.string(),
        fields: z.array(z.string())
    }))
});

// Main config schema
const ConfigSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
    imageUrl: z.string().url("Must be a valid URL"),
    version: z.string().regex(/^\d+\.\d+\.\d+$/, "Version must be in format x.y.z"),
    category: z.string().min(1, "Category is required"),
    adsConfig: AdsConfigSchema,
    defaultJsonConfig: DefaultJsonConfigSchema,
    categoryTypes: z.array(CategoryTypeSchema),
    articleTypes: z.array(ArticleTypeSchema),
    configSchema: z.record(z.any()),
    configFormConfig: ConfigFormConfigSchema.optional()
});

async function validateConfig() {
    try {
        console.log('🔍 Validating config.ts with comprehensive schema...');

        const configPath = path.join(process.cwd(), 'config.ts');

        if (!fs.existsSync(configPath)) {
            throw new Error('config.ts file not found');
        }

        // Import the config using dynamic import with a timestamp to avoid caching
        const configModule = await import(`${configPath}?t=${Date.now()}`);
        const config = configModule.default || configModule.defaultConfog;

        if (!config) {
            throw new Error('No default export found in config.ts');
        }

        console.log('📋 Validating config structure...');

        // Validate with Zod schema
        const validatedConfig = ConfigSchema.parse(config);

        console.log('✅ Config validation passed!');
        console.log(`📝 Template: ${validatedConfig.name}`);
        console.log(`📖 Description: ${validatedConfig.description}`);
        console.log(`🏷️  Category: ${validatedConfig.category}`);
        console.log(`� Version: ${validatedConfig.version}`);
        console.log(`🔧 Ad Types: ${validatedConfig.adsConfig.adTypes.length} configured`);
        console.log(`📂 Category Types: ${validatedConfig.categoryTypes.length} defined`);
        console.log(`📄 Article Types: ${validatedConfig.articleTypes.length} defined`);
        console.log(`⚙️  Config Schema: ${Object.keys(validatedConfig.configSchema).length} sections`);

        // Validate specific requirements
        console.log('\n📊 Detailed validation:');

        // Check categoryTypes structure
        validatedConfig.categoryTypes.forEach((cat, index) => {
            console.log(`  ✅ Category Type ${index + 1}: ${cat.name} (${cat.type})`);
        });

        // Check articleTypes structure  
        validatedConfig.articleTypes.forEach((art, index) => {
            const isDefault = art.isDefault ? ' [DEFAULT]' : '';
            console.log(`  ✅ Article Type ${index + 1}: ${art.name} (${art.type})${isDefault}`);
        });

        // Check config schema sections
        const configSections = Object.keys(validatedConfig.configSchema.properties || {});
        console.log(`  ✅ Config Schema sections: ${configSections.join(', ')}`);

        // Check required defaultJsonConfig sections
        const requiredSections = ['general', 'theme', 'navigation', 'socialMedia', 'seo', 'contact'];
        const missingSections = requiredSections.filter(section =>
            !validatedConfig.defaultJsonConfig[section]
        );

        if (missingSections.length > 0) {
            console.log(`  ⚠️  Missing defaultJsonConfig sections: ${missingSections.join(', ')}`);
        } else {
            console.log('  ✅ All required defaultJsonConfig sections present');
        }

        // Validate specific data quality
        console.log('\n🔬 Data Quality Checks:');

        // Check if at least one articleType is default
        const hasDefaultArticleType = validatedConfig.articleTypes.some(art => art.isDefault);
        console.log(`  ${hasDefaultArticleType ? '✅' : '⚠️ '} Default article type: ${hasDefaultArticleType ? 'Found' : 'Missing - at least one should be default'}`);

        // Check email format in defaultJsonConfig
        const contactEmail = validatedConfig.defaultJsonConfig.contact?.email;
        if (contactEmail) {
            console.log(`  ✅ Contact email: ${contactEmail}`);
        }

        // Check theme colors format
        const themeColors = ['primary', 'secondary', 'accent'];
        const invalidColors = themeColors.filter(color => {
            const colorValue = validatedConfig.defaultJsonConfig.theme[color];
            return !colorValue || !colorValue.match(/^#[0-9A-Fa-f]{6}$/);
        });

        if (invalidColors.length > 0) {
            console.log(`  ⚠️  Invalid color format: ${invalidColors.join(', ')} (should be hex format #RRGGBB)`);
        } else {
            console.log('  ✅ Theme colors: All in valid hex format');
        }

        console.log('\n🎉 Config validation completed successfully!');
        console.log('Your template configuration follows the expected SaaS schema.');
        console.log('\n📋 Summary:');
        console.log(`  • Template: ${validatedConfig.name} v${validatedConfig.version}`);
        console.log(`  • Category: ${validatedConfig.category}`);
        console.log(`  • Ad configurations: ${validatedConfig.adsConfig.adTypes.length} types`);
        console.log(`  • Content types: ${validatedConfig.categoryTypes.length} categories, ${validatedConfig.articleTypes.length} articles`);
        console.log(`  • Schema sections: ${Object.keys(validatedConfig.configSchema.properties || {}).length}`); return true;

    } catch (error) {
        console.error('❌ Config validation failed:');

        if (error.errors) {
            // Zod validation errors
            error.errors.forEach(err => {
                const path = err.path.join('.');
                console.error(`  • ${path}: ${err.message}`);
            });
        } else {
            console.error(`  • ${error.message}`);
        }

        console.log('\n💡 Common issues to check:');
        console.log('  - Ensure all required fields are present');
        console.log('  - Check that categoryTypes is an array with proper structure');
        console.log('  - Verify articleTypes has required schema and formConfig');
        console.log('  - Confirm configSchema follows JSON Schema format');
        console.log('  - Check that URLs are valid and version follows x.y.z format');

        process.exit(1);
    }
}

// Run validation
validateConfig();