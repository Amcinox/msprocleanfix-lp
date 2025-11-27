// MsProCleanFix Configuration
// Easy-to-configure settings for your cleaning service website

export const siteConfig = {
    // Business Information
    business: {
        name: 'MsProCleanFix',
        tagline: 'Professional Cleaning & Fixing Services in Canada',
        description: 'Your trusted partner for residential and commercial cleaning, maintenance, and repair services across Canada. Quality service, affordable prices, guaranteed satisfaction.',
        logo: '/logo.PNG',
        favicon: '/favicon.ico',
    },

    // Contact Information
    contact: {
        phone: '+1 (555) 123-4567', // Update with your actual phone number
        email: 'info@msprocleanfix.ca', // Update with your actual email
        address: '123 Main Street, Toronto, ON M5H 2N2, Canada', // Update with your actual address
        hours: {
            weekday: 'Monday - Friday: 8:00 AM - 6:00 PM',
            weekend: 'Saturday: 9:00 AM - 5:00 PM',
            sunday: 'Sunday: Closed'
        }
    },

    // Social Media Links
    social: {
        facebook: 'https://facebook.com/msprocleanfix', // Update with your actual link
        instagram: 'https://instagram.com/msprocleanfix', // Update with your actual link
        twitter: 'https://twitter.com/msprocleanfix', // Update with your actual link or set to empty string
        linkedin: 'https://linkedin.com/company/msprocleanfix', // Update with your actual link or set to empty string
        youtube: '', // Optional: Add if you have a YouTube channel
    },

    // Services Offered
    services: [
        {
            id: 'residential-cleaning',
            title: 'Residential Cleaning',
            description: 'Deep cleaning for your home including kitchens, bathrooms, living areas, and bedrooms.',
            icon: 'Home',
            features: ['Deep cleaning', 'Regular maintenance', 'Move-in/Move-out cleaning', 'Post-construction cleaning']
        },
        {
            id: 'commercial-cleaning',
            title: 'Commercial Cleaning',
            description: 'Professional cleaning services for offices, retail spaces, and commercial buildings.',
            icon: 'Building2',
            features: ['Office cleaning', 'Retail space cleaning', 'Floor care', 'Window cleaning']
        },
        {
            id: 'carpet-cleaning',
            title: 'Carpet & Upholstery Cleaning',
            description: 'Professional steam cleaning for carpets, rugs, and upholstered furniture.',
            icon: 'Sofa',
            features: ['Steam cleaning', 'Stain removal', 'Odor elimination', 'Fabric protection']
        },
        {
            id: 'handyman-services',
            title: 'Handyman & Fixing Services',
            description: 'Quick fixes and repairs for your home or office maintenance needs.',
            icon: 'Wrench',
            features: ['Minor repairs', 'Furniture assembly', 'Painting', 'Basic plumbing & electrical']
        },
        {
            id: 'window-cleaning',
            title: 'Window Cleaning',
            description: 'Crystal clear windows for residential and commercial properties.',
            icon: 'Frame',
            features: ['Interior & exterior windows', 'High-rise cleaning', 'Screen cleaning', 'Track & sill cleaning']
        },
        {
            id: 'pressure-washing',
            title: 'Pressure Washing',
            description: 'Exterior cleaning for driveways, decks, patios, and building exteriors.',
            icon: 'Droplet',
            features: ['Driveway cleaning', 'Deck restoration', 'Patio cleaning', 'Building exterior wash']
        }
    ],

    // Service Areas
    serviceAreas: [
        'Toronto',
        'Mississauga',
        'Brampton',
        'Hamilton',
        'Markham',
        'Vaughan',
        'Ottawa',
        'Montreal',
        'Vancouver',
        'Calgary',
        'Edmonton'
    ],

    // SEO Configuration
    seo: {
        title: 'MsProCleanFix - Professional Cleaning & Fixing Services in Canada',
        description: 'Trusted cleaning and repair services across Canada. Residential & commercial cleaning, handyman services, carpet cleaning, and more. Quality guaranteed. Book now!',
        keywords: [
            'cleaning services Canada',
            'professional cleaning',
            'residential cleaning',
            'commercial cleaning',
            'handyman services',
            'carpet cleaning',
            'house cleaning',
            'office cleaning',
            'cleaning company Canada',
            'home maintenance',
            'repair services'
        ],
        ogImage: '/og-image.jpg', // Add an Open Graph image to public folder
        twitterCard: 'summary_large_image',
    },

    // Features & Benefits
    features: [
        {
            title: 'Experienced Professionals',
            description: 'Our team of trained and certified cleaning professionals delivers exceptional results every time.',
            icon: 'Award'
        },
        {
            title: 'Eco-Friendly Products',
            description: 'We use environmentally safe cleaning products that are tough on dirt but gentle on your family and pets.',
            icon: 'Leaf'
        },
        {
            title: '100% Satisfaction Guarantee',
            description: 'Not happy with our service? We\'ll come back and make it right, or your money back.',
            icon: 'ShieldCheck'
        },
        {
            title: 'Flexible Scheduling',
            description: 'Book services at your convenience with same-day and emergency service options available.',
            icon: 'Calendar'
        },
        {
            title: 'Affordable Pricing',
            description: 'Competitive rates with transparent pricing and no hidden fees. Get a free quote today.',
            icon: 'DollarSign'
        },
        {
            title: 'Fully Insured & Bonded',
            description: 'Complete peace of mind with our fully insured and bonded professional cleaning services.',
            icon: 'Shield'
        }
    ],

    // Testimonials
    testimonials: [
        {
            name: 'Sarah Thompson',
            location: 'Toronto, ON',
            rating: 5,
            text: 'MsProCleanFix transformed our home! Their attention to detail is incredible. I highly recommend their services to anyone looking for professional cleaning.',
            service: 'Residential Cleaning'
        },
        {
            name: 'David Martinez',
            location: 'Vancouver, BC',
            rating: 5,
            text: 'We use MsProCleanFix for our office cleaning and they never disappoint. Professional, reliable, and thorough. Our workspace always looks fantastic.',
            service: 'Commercial Cleaning'
        },
        {
            name: 'Jennifer Lee',
            location: 'Montreal, QC',
            rating: 5,
            text: 'The handyman service was excellent! They fixed multiple issues in our home quickly and professionally. Will definitely use them again.',
            service: 'Handyman Services'
        },
        {
            name: 'Michael Brown',
            location: 'Calgary, AB',
            rating: 5,
            text: 'Best carpet cleaning service I\'ve ever used. They removed stains I thought were permanent. My carpets look brand new!',
            service: 'Carpet Cleaning'
        }
    ],

    // Call to Action
    cta: {
        primary: {
            text: 'Get Free Quote',
            href: '#contact'
        },
        secondary: {
            text: 'Call Now',
            href: 'tel:+15551234567'
        }
    }
};

export const defaultConfog = {
    name: 'usePromptly Template',
    description: 'A template for usePromptly',
    imageUrl: 'https://www.usepromptly.com/template/preview.png',
    version: "1.0.0",
    category: 'blog',
    adsConfig: {
        "layoutStructure": {
            "pages": {
                "layout": {
                    "name": "Global Layout",
                    "description": "Global sticky ads that appear across all pages",
                    "structure": [
                        {
                            "section": "sticky-left",
                            "name": "Left Sticky Sidebar",
                            "grid": "fixed",
                            "canDropAd": true,
                            "adPosition": "sticky-left",
                            "adType": "sticky",
                            "height": "600px",
                            "description": "Fixed left sidebar sticky ad",
                            "responsive": {
                                "mobile": "hidden",
                                "tablet": "hidden",
                                "desktop": "visible"
                            }
                        },
                        {
                            "section": "sticky-right",
                            "name": "Right Sticky Sidebar",
                            "grid": "fixed",
                            "canDropAd": true,
                            "adPosition": "sticky-right",
                            "adType": "sticky",
                            "height": "600px",
                            "description": "Fixed right sidebar sticky ad",
                            "responsive": {
                                "mobile": "hidden",
                                "tablet": "hidden",
                                "desktop": "visible"
                            }
                        },
                        {
                            "section": "sticky-bottom",
                            "name": "Bottom Sticky Banner",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "sticky-bottom",
                            "adType": "sticky",
                            "height": "90px",
                            "description": "Fixed bottom sticky banner",
                            "responsive": {
                                "mobile": "visible",
                                "tablet": "visible",
                                "desktop": "visible"
                            }
                        }
                    ],
                    "positions": {
                        "sticky-left": {
                            "name": "Left Sticky Sidebar",
                            "description": "Global left sticky sidebar ad",
                            "type": "sticky",
                            "recommendedSize": "160x600",
                            "location": "Fixed left position across all pages",
                            "preview": "/previews/layout-sticky-left.png"
                        },
                        "sticky-right": {
                            "name": "Right Sticky Sidebar",
                            "description": "Global right sticky sidebar ad",
                            "type": "sticky",
                            "recommendedSize": "160x600",
                            "location": "Fixed right position across all pages",
                            "preview": "/previews/layout-sticky-right.png"
                        },
                        "sticky-bottom": {
                            "name": "Bottom Sticky Banner",
                            "description": "Global bottom sticky banner ad",
                            "type": "sticky",
                            "recommendedSize": "728x90",
                            "location": "Fixed bottom position across all pages",
                            "preview": "/previews/layout-sticky-bottom.png"
                        }
                    }
                },
                "home": {
                    "name": "Home Page",
                    "description": "Main landing page with featured recipes and categories",
                    "structure": [
                        {
                            "section": "header",
                            "name": "Header",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "header-banner",
                            "adType": "header",
                            "height": "80px",
                            "description": "Navigation and header banner area"
                        },
                        {
                            "section": "hero",
                            "name": "Hero Section",
                            "grid": "12/12",
                            "layout": "columns",
                            "canDropAd": false,
                            "description": "Main hero content area",
                            "children": [
                                {
                                    "section": "hero-content",
                                    "name": "Hero Content",
                                    "grid": "8/12",
                                    "canDropAd": false,
                                    "description": "Main hero content"
                                },
                                {
                                    "section": "hero-sidebar",
                                    "name": "Hero Sidebar",
                                    "grid": "4/12",
                                    "canDropAd": true,
                                    "adPosition": "hero-sidebar",
                                    "adType": "sidebar",
                                    "height": "300px",
                                    "description": "Sidebar ad next to hero"
                                }
                            ]
                        },
                        {
                            "section": "content",
                            "name": "Main Content",
                            "grid": "12/12",
                            "layout": "columns",
                            "canDropAd": false,
                            "description": "Main content area",
                            "children": [
                                {
                                    "section": "articles",
                                    "name": "Articles",
                                    "grid": "8/12",
                                    "canDropAd": true,
                                    "adPosition": "content-top",
                                    "adType": "paragraphs",
                                    "height": "250px",
                                    "description": "Article content with inline ads"
                                },
                                {
                                    "section": "sidebar",
                                    "name": "Sidebar",
                                    "grid": "4/12",
                                    "canDropAd": true,
                                    "adPosition": "main-sidebar",
                                    "adType": "sidebar",
                                    "height": "600px",
                                    "description": "Main sidebar area"
                                }
                            ]
                        },
                        {
                            "section": "footer",
                            "name": "Footer",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "footer-banner",
                            "adType": "footer",
                            "height": "100px",
                            "description": "Footer banner area"
                        }
                    ],
                    "positions": {
                        "header-banner": {
                            "name": "Header Banner",
                            "description": "Banner ad in the header area below navigation",
                            "type": "header",
                            "recommendedSize": "728x90 or 970x250",
                            "location": "Header section below navigation",
                            "preview": "/previews/home-header-banner.png"
                        },
                        "hero-sidebar": {
                            "name": "Hero Sidebar",
                            "description": "Sidebar ad next to hero content",
                            "type": "sidebar",
                            "recommendedSize": "300x250",
                            "location": "Right side of hero section",
                            "preview": "/previews/home-hero-sidebar.png"
                        },
                        "content-top": {
                            "name": "Content Top",
                            "description": "Inline ad after featured recipes section",
                            "type": "paragraphs",
                            "recommendedSize": "728x90",
                            "location": "After featured recipes section",
                            "preview": "/previews/home-content-inline.png"
                        },
                        "main-sidebar": {
                            "name": "Main Sidebar",
                            "description": "Main sidebar ad area",
                            "type": "sidebar",
                            "recommendedSize": "300x600",
                            "location": "Main sidebar area",
                            "preview": "/previews/home-main-sidebar.png"
                        },
                        "footer-banner": {
                            "name": "Footer Banner",
                            "description": "Banner ad in footer area",
                            "type": "footer",
                            "recommendedSize": "728x90",
                            "location": "Footer section",
                            "preview": "/previews/home-footer-banner.png"
                        }
                    }
                },
                "recipe": {
                    "name": "Recipe Page",
                    "description": "Individual recipe pages with ingredients and instructions",
                    "structure": [
                        {
                            "section": "header",
                            "name": "Header",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "recipe-header",
                            "adType": "header",
                            "height": "80px",
                            "description": "Navigation and header banner area"
                        },
                        {
                            "section": "recipe-hero",
                            "name": "Recipe Hero",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "recipe-top",
                            "adType": "banner",
                            "height": "150px",
                            "description": "Recipe header with ad space"
                        },
                        {
                            "section": "recipe-content",
                            "name": "Recipe Content",
                            "grid": "12/12",
                            "layout": "columns",
                            "canDropAd": false,
                            "description": "Recipe content layout",
                            "children": [
                                {
                                    "section": "recipe-main",
                                    "name": "Recipe Main",
                                    "grid": "8/12",
                                    "canDropAd": true,
                                    "adPosition": "after-ingredients",
                                    "adType": "paragraphs",
                                    "height": "250px",
                                    "description": "Recipe ingredients and instructions with inline ads"
                                },
                                {
                                    "section": "recipe-sidebar",
                                    "name": "Recipe Sidebar",
                                    "grid": "4/12",
                                    "canDropAd": true,
                                    "adPosition": "recipe-sidebar",
                                    "adType": "sidebar",
                                    "height": "600px",
                                    "description": "Recipe sidebar area"
                                }
                            ]
                        },
                        {
                            "section": "recipe-bottom",
                            "name": "Recipe Bottom",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "after-instructions",
                            "adType": "banner",
                            "height": "200px",
                            "description": "Ad after recipe instructions"
                        },
                        {
                            "section": "footer",
                            "name": "Footer",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "footer-banner",
                            "adType": "footer",
                            "height": "100px",
                            "description": "Footer banner area"
                        }
                    ],
                    "positions": {
                        "recipe-header": {
                            "name": "Recipe Header",
                            "description": "Banner ad above recipe title",
                            "type": "header",
                            "recommendedSize": "728x90",
                            "location": "Above recipe title",
                            "preview": "/previews/recipe-header.png"
                        },
                        "recipe-top": {
                            "name": "Recipe Top",
                            "description": "Banner ad below recipe hero",
                            "type": "banner",
                            "recommendedSize": "728x90",
                            "location": "Below recipe hero section",
                            "preview": "/previews/recipe-top.png"
                        },
                        "recipe-sidebar": {
                            "name": "Recipe Sidebar",
                            "description": "Sidebar ad in recipe page",
                            "type": "sidebar",
                            "recommendedSize": "300x600",
                            "location": "Recipe page sidebar",
                            "preview": "/previews/recipe-sidebar.png"
                        },
                        "after-ingredients": {
                            "name": "After Ingredients",
                            "description": "Ad after ingredients list",
                            "type": "paragraphs",
                            "recommendedSize": "300x250",
                            "location": "After ingredients section",
                            "preview": "/previews/recipe-after-ingredients.png"
                        },
                        "after-instructions": {
                            "name": "After Instructions",
                            "description": "Ad after cooking instructions",
                            "type": "banner",
                            "recommendedSize": "728x90",
                            "location": "After instructions section",
                            "preview": "/previews/recipe-after-instructions.png"
                        },
                        "footer-banner": {
                            "name": "Footer Banner",
                            "description": "Banner ad in footer area",
                            "type": "footer",
                            "recommendedSize": "728x90",
                            "location": "Footer section",
                            "preview": "/previews/recipe-footer-banner.png"
                        }
                    }
                },
                "article": {
                    "name": "Article Page",
                    "description": "Blog articles and cooking tips pages",
                    "structure": [
                        {
                            "section": "header",
                            "name": "Header",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "article-header",
                            "adType": "header",
                            "height": "80px",
                            "description": "Navigation and header banner area"
                        },
                        {
                            "section": "article-content",
                            "name": "Article Content",
                            "grid": "12/12",
                            "layout": "columns",
                            "canDropAd": false,
                            "description": "Article content layout",
                            "children": [
                                {
                                    "section": "article-body",
                                    "name": "Article Body",
                                    "grid": "8/12",
                                    "canDropAd": true,
                                    "adPosition": "article-top",
                                    "adType": "paragraphs",
                                    "height": "200px",
                                    "description": "Article content with inline ads"
                                },
                                {
                                    "section": "article-sidebar",
                                    "name": "Article Sidebar",
                                    "grid": "4/12",
                                    "canDropAd": true,
                                    "adPosition": "article-sidebar",
                                    "adType": "sidebar",
                                    "height": "400px",
                                    "description": "Article sidebar area"
                                }
                            ]
                        },
                        {
                            "section": "article-bottom",
                            "name": "Article Bottom",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "article-bottom",
                            "adType": "banner",
                            "height": "150px",
                            "description": "Ad at bottom of article"
                        },
                        {
                            "section": "footer",
                            "name": "Footer",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "footer-banner",
                            "adType": "footer",
                            "height": "100px",
                            "description": "Footer banner area"
                        }
                    ],
                    "positions": {
                        "article-header": {
                            "name": "Article Header",
                            "description": "Banner ad above article title",
                            "type": "header",
                            "recommendedSize": "728x90",
                            "location": "Above article title",
                            "preview": "/previews/article-header.png"
                        },
                        "article-sidebar": {
                            "name": "Article Sidebar",
                            "description": "Sidebar ad in article page",
                            "type": "sidebar",
                            "recommendedSize": "300x250",
                            "location": "Article sidebar",
                            "preview": "/previews/article-sidebar.png"
                        },
                        "article-top": {
                            "name": "Article Content Top",
                            "description": "Inline ad at top of article content",
                            "type": "paragraphs",
                            "recommendedSize": "300x250",
                            "location": "Top of article content",
                            "preview": "/previews/article-content-top.png"
                        },
                        "article-bottom": {
                            "name": "Article Bottom",
                            "description": "Ad at bottom of article",
                            "type": "banner",
                            "recommendedSize": "728x90",
                            "location": "Bottom of article content",
                            "preview": "/previews/article-bottom.png"
                        },
                        "footer-banner": {
                            "name": "Footer Banner",
                            "description": "Banner ad in footer area",
                            "type": "footer",
                            "recommendedSize": "728x90",
                            "location": "Footer section",
                            "preview": "/previews/article-footer-banner.png"
                        }
                    }
                },
                "category": {
                    "name": "Category Page",
                    "description": "Recipe category listing pages",
                    "structure": [
                        {
                            "section": "header",
                            "name": "Header",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "category-header",
                            "adType": "header",
                            "height": "80px",
                            "description": "Navigation and header banner area"
                        },
                        {
                            "section": "category-hero",
                            "name": "Category Hero",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "category-top",
                            "adType": "banner",
                            "height": "150px",
                            "description": "Category header with ad space"
                        },
                        {
                            "section": "category-content",
                            "name": "Category Content",
                            "grid": "12/12",
                            "layout": "columns",
                            "canDropAd": false,
                            "description": "Category content layout",
                            "children": [
                                {
                                    "section": "category-list",
                                    "name": "Category List",
                                    "grid": "8/12",
                                    "canDropAd": true,
                                    "adPosition": "between-posts",
                                    "adType": "paragraphs",
                                    "height": "200px",
                                    "description": "List of articles in category with inline ads"
                                },
                                {
                                    "section": "category-sidebar",
                                    "name": "Category Sidebar",
                                    "grid": "4/12",
                                    "canDropAd": true,
                                    "adPosition": "category-sidebar",
                                    "adType": "sidebar",
                                    "height": "500px",
                                    "description": "Category sidebar area"
                                }
                            ]
                        },
                        {
                            "section": "footer",
                            "name": "Footer",
                            "grid": "12/12",
                            "canDropAd": true,
                            "adPosition": "footer-banner",
                            "adType": "footer",
                            "height": "100px",
                            "description": "Footer banner area"
                        }
                    ],
                    "positions": {
                        "category-header": {
                            "name": "Category Header",
                            "description": "Banner ad above category title",
                            "type": "header",
                            "recommendedSize": "728x90",
                            "location": "Above category title",
                            "preview": "/previews/category-header.png"
                        },
                        "category-top": {
                            "name": "Category Top",
                            "description": "Banner ad below category hero",
                            "type": "banner",
                            "recommendedSize": "728x90",
                            "location": "Below category hero section",
                            "preview": "/previews/category-top.png"
                        },
                        "category-sidebar": {
                            "name": "Category Sidebar",
                            "description": "Sidebar ad in category page",
                            "type": "sidebar",
                            "recommendedSize": "300x250",
                            "location": "Category page sidebar",
                            "preview": "/previews/category-sidebar.png"
                        },
                        "between-posts": {
                            "name": "Between Posts",
                            "description": "Ad between recipe listings (every 6 recipes)",
                            "type": "paragraphs",
                            "recommendedSize": "728x90",
                            "location": "Between recipe listings",
                            "preview": "/previews/category-between-posts.png"
                        },
                        "footer-banner": {
                            "name": "Footer Banner",
                            "description": "Banner ad in footer area",
                            "type": "footer",
                            "recommendedSize": "728x90",
                            "location": "Footer section",
                            "preview": "/previews/category-footer-banner.png"
                        }
                    }
                }
            }
        },
        "adTypes": [
            {
                "type": "header",
                "name": "Header Ad",
                "description": "Banner ads that appear in the header area",
                "commonSizes": ["728x90", "970x90", "320x50"],
                "placement": "header"
            },
            {
                "type": "banner",
                "name": "Banner Ad",
                "description": "Horizontal banner ads for content areas",
                "commonSizes": ["728x90", "970x250", "320x50"],
                "placement": "inline"
            },
            {
                "type": "sidebar",
                "name": "Sidebar Ad",
                "description": "Square or rectangular ads for sidebars",
                "commonSizes": ["300x250", "336x280", "300x600"],
                "placement": "sidebar"
            },
            {
                "type": "paragraphs",
                "name": "Inline Content Ad",
                "description": "Ads that appear within content flow between paragraphs",
                "commonSizes": ["728x90", "300x250", "320x50"],
                "placement": "content"
            },
            {
                "type": "sticky",
                "name": "Sticky Ad",
                "description": "Ads that remain visible during scrolling",
                "commonSizes": ["300x600", "160x600", "300x250"],
                "placement": "fixed"
            },
            {
                "type": "footer",
                "name": "Footer Ad",
                "description": "Ads that appear in the footer area",
                "commonSizes": ["728x90", "970x250"],
                "placement": "footer"
            }
        ],
        "responsiveBreakpoints": {
            "mobile": "max-width: 768px",
            "tablet": "min-width: 769px and max-width: 1024px",
            "desktop": "min-width: 1025px"
        }
    },
    defaultJsonConfig: {
        "general": {
            "name": "usePromptly Template",
            "title": "usePromptly Template - A Template for Your Needs",
            "description": "A template designed for use with usePromptly.",
            "favicon": "/favicon.ico",
            "logo": {
                "title": "usePromptly Template",
                "subtitle": "with love",
                "imageUrl": "https://www.usepromptly.com/template/logo.png",
            }
        },
        "theme": {
            "primary": "#92d5d2",
            "secondary": "#f4bcc6",
            "accent": "#8B4513",
            "background": "#ffffff",
            "surface": "#f8f9fa",
            "text": {
                "primary": "#1a1a1a",
                "secondary": "#666666",
                "muted": "#999999"
            },
            "border": "#e5e5e5",
            "success": "#10b981",
            "warning": "#f59e0b",
            "error": "#ef4444"
        },
        "navigation": {
            "headerNavigation": [
                {
                    "label": "Home",
                    "url": "/",
                    "type": "internal",
                    "target": "_self",
                    "order": 0,
                    "children": []
                },
                {
                    "label": "Recipes",
                    "url": "/recipes",
                    "type": "internal",
                    "target": "_self",
                    "order": 1,
                    "children": [
                        {
                            "label": "Main Dishes",
                            "url": "/category/main-dishes",
                            "type": "internal",
                            "target": "_self",
                            "order": 0
                        },
                        {
                            "label": "Appetizers",
                            "url": "/category/appetizers",
                            "type": "internal",
                            "target": "_self",
                            "order": 1
                        },
                        {
                            "label": "Desserts",
                            "url": "/category/desserts",
                            "type": "internal",
                            "target": "_self",
                            "order": 2
                        },
                        {
                            "label": "Beverages",
                            "url": "/category/beverages",
                            "type": "internal",
                            "target": "_self",
                            "order": 3
                        }
                    ]
                },
                {
                    "label": "Categories",
                    "url": "#",
                    "type": "internal",
                    "target": "_self",
                    "order": 2,
                    "children": [
                        {
                            "label": "Quick & Easy",
                            "url": "/category/quick-easy",
                            "type": "internal",
                            "target": "_self",
                            "order": 0
                        },
                        {
                            "label": "Healthy Options",
                            "url": "/category/healthy",
                            "type": "internal",
                            "target": "_self",
                            "order": 1
                        },
                        {
                            "label": "Family Favorites",
                            "url": "/category/family-favorites",
                            "type": "internal",
                            "target": "_self",
                            "order": 2
                        },
                        {
                            "label": "Holiday Specials",
                            "url": "/category/holiday",
                            "type": "internal",
                            "target": "_self",
                            "order": 3
                        }
                    ]
                },
                {
                    "label": "About",
                    "url": "/about",
                    "type": "internal",
                    "target": "_self",
                    "order": 3,
                    "children": []
                },
                {
                    "label": "Contact",
                    "url": "/contact",
                    "type": "internal",
                    "target": "_self",
                    "order": 4,
                    "children": []
                }
            ],
            "footerNavigation": [
                {
                    "label": "Privacy Policy",
                    "url": "/privacy",
                    "type": "internal",
                    "target": "_self",
                    "order": 0,
                    "children": []
                },
                {
                    "label": "Terms of Service",
                    "url": "/terms",
                    "type": "internal",
                    "target": "_self",
                    "order": 1,
                    "children": []
                }
            ]
        },
        "socialMedia": {
            "platforms": [
                {
                    "platform": "instagram",
                    "url": "https://instagram.com/royalrecipe",
                    "icon": "instagram"
                },
                {
                    "platform": "pinterest",
                    "url": "https://pinterest.com/royalrecipe",
                    "icon": "pinterest"
                }
            ]
        },
        "seo": {
            "title": "Royal Recipe - Delicious Recipes & Cooking Tips",
            "description": "Discover delicious recipes, cooking tips, and culinary inspiration at Royal Recipe.",
            "keywords": ["recipes", "cooking", "food", "kitchen", "culinary"],
            "ogImage": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=630&fit=crop&crop=center",
            "ogType": "website",
            "twitterCard": "summary_large_image"
        },
        "contact": {
            "email": "hello@kitchenfun.com"
        },
        "features": {
            "enableComments": true,
            "enableNewsletter": true,
            "enableSocialSharing": true,
            "enableRelatedPosts": true,
            "enableTableOfContents": true,
            "showReadingTime": true,
            "showAuthorBio": true,
            "articlesPerPage": 12,
            "featuredArticlesCount": 3
        },
        "analytics": {},
        "legal": {
            "privacyPolicyUrl": "/privacy",
            "termsOfServiceUrl": "/terms"
        },
        "homeSections": {
            "whatsNew": {
                "enabled": true,
                "title": "What's New",
                "order": 1,
                "contentType": "category", // "category" or "manual"
                "categoryId": null, // specific category ID
                "articleCount": 6,
                "orderBy": "created_at", // "created_at", "name", "views", "updated_at"
                "orderDirection": "desc", // "asc" or "desc"
                "manualArticles": [] // array of specific article IDs when contentType is "manual"
            },
            "familyFavorites": {
                "enabled": true,
                "title": "Family Favorites",
                "order": 2,
                "contentType": "category",
                "categoryId": null,
                "articleCount": 8,
                "orderBy": "views",
                "orderDirection": "desc",
                "manualArticles": []
            },
            "readersLove": {
                "enabled": true,
                "title": "Readers Love These Recipes!",
                "order": 3,
                "contentType": "category",
                "categoryId": null,
                "articleCount": 6,
                "orderBy": "views",
                "orderDirection": "desc",
                "manualArticles": []
            },
            "mostPopular": {
                "enabled": true,
                "title": "Our Most Popular Recipes",
                "order": 4,
                "contentType": "category",
                "categoryId": null,
                "articleCount": 8,
                "orderBy": "views",
                "orderDirection": "desc",
                "manualArticles": []
            },
            "whatsForDinner": {
                "enabled": true,
                "title": "What's For Dinner?",
                "order": 5,
                "contentType": "category",
                "categoryId": null,
                "articleCount": 6,
                "orderBy": "created_at",
                "orderDirection": "desc",
                "manualArticles": []
            }
        },
        "extra": {
            "home": {
                "iconCategories": [
                    { "title": "SNACKS", "icon": "Coffee", "url": "/category/snacks" },
                    { "title": "CASSEROLES", "icon": "UtensilsCrossed", "url": "/category/casseroles" },
                    { "title": "SALADS", "icon": "Salad", "url": "/category/salads" },
                    { "title": "DRINKS", "icon": "GlassWater", "url": "/category/drinks" },
                    { "title": "SIDE DISHES", "icon": "Soup", "url": "/category/side-dishes" },
                    { "title": "AIR FRYER", "icon": "Wind", "url": "/category/air-fryer" },
                    { "title": "INSTANT POT", "icon": "Timer", "url": "/category/instant-pot" },
                    { "title": "SLOW COOKER", "icon": "Utensils", "url": "/category/slow-cooker" },
                    { "title": "RECIPE INDEX", "icon": "BookOpen", "url": "/recipes" }
                ],
                "subscriptionSection": [
                    {
                        "title": "GET NEW RECIPES",
                        "subtitle": "IN YOUR INBOX",
                        "buttonText": "SUBSCRIBE NOW",
                        "buttonIcon": "💌",
                        "redirectUrl": "/subscribe"
                    },
                    {
                        "title": "VISIT OUR SHOP",
                        "subtitle": "FIND GREAT GIFT IDEAS!",
                        "buttonText": "SHOP NOW",
                        "buttonIcon": "🛍️",
                        "redirectUrl": "/subscribe"
                    }
                ],
                "familySection": {
                    "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2019/09/Mom-and-Sons-Kitchen-Fun-small.jpg",
                    "title": "Hi I'm Jill!",
                    "description": "I am a mom of three awesome boys. I love to cook and they love to eat! Here you will find deliciously simple tried and true recipes that the entire family will love, along with other tips and tricks to make life easier and more fun!",
                    "buttonText": "More About Us",
                    "buttonUrl": "/about",
                    "favorites": [
                        {
                            "title": "Lemon Loaf Cake (Starbucks Copycat)",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2019/07/tater-tot-casserole-on-plate-feature-400x400.jpg",
                            "url": "/recipes/lemon-loaf-cake",
                            "rating": 5,
                            "reviewText": "I absolutely love this recipe! I think it's even better than Starbucks' lemon loaf cake.",
                            "reviewAuthor": "Robyn"
                        },
                        {
                            "title": "Big Mac Tacos (Smash Burger Tacos)",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2022/01/texas-sheet-cake-cookies-feature-400x400.jpg",
                            "url": "/recipes/big-mac-tacos",
                            "rating": 5,
                            "reviewText": "A big hit for the whole family! My pickiest kid loved it and a nice change from regular tacos.",
                            "reviewAuthor": "Amy"
                        },
                        {
                            "title": "4-ingredient Peanut Butter Balls",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2020/11/frito-pie-recipe-feature-400x400.jpg",
                            "url": "/recipes/peanut-butter-balls",
                            "rating": 5,
                            "reviewText": "These are far the best recipe for peanut butter balls. My grand daughter loves them and they are so easy to make.",
                            "reviewAuthor": "Tracie"
                        },
                        {
                            "title": "Easy Orange Chicken (4-ingredients)",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2022/03/peanut-butter-stuffed-cookies-feature-400x400.jpg",
                            "url": "/recipes/easy-orange-chicken",
                            "rating": 5,
                            "reviewText": "Made this dish for the family. They absolutely loved it. Said it was better than what we get at the mall.",
                            "reviewAuthor": "Terri"
                        },
                        {
                            "title": "Caramel Apple Dump Cake",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2019/07/tater-tot-casserole-on-plate-feature-400x400.jpg",
                            "url": "/recipes/caramel-apple-dump-cake",
                            "rating": 5,
                            "reviewText": "I made this last night. Amazing! Kind of dangerous because I couldn't stop eating it! I'm glad I found this recipe!",
                            "reviewAuthor": "Dawn"
                        },
                        {
                            "title": "Broccoli Cheddar Soup (Panera Copycat)",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2022/01/texas-sheet-cake-cookies-feature-400x400.jpg",
                            "url": "/recipes/broccoli-cheddar-soup",
                            "rating": 5,
                            "reviewText": "This soup is better than the restaurants! One of my families favorite soups. I will continue using.",
                            "reviewAuthor": "Ashley"
                        }
                    ]
                },
                "recipeSpotlight": {
                    "title": "RECIPE SPOTLIGHT",
                    "subtitle": "Monte Cristo Sandwich",
                    "description": "Featuring deli ham, turkey and slices of Swiss cheese piled on white bread with raspberry jam. The sandwich is dipped in egg then cooked until golden brown. Perfect for breakfast, brunch, or lunch!",
                    "buttonText": "Browse More Easy Lunch Recipes",
                    "buttonUrl": "/category/lunch",
                    "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2020/11/frito-pie-recipe-feature-400x400.jpg"
                },
                "whatsForDinnerSection": {
                    "title": "What's For Dinner?",
                    "description": "School is starting and evenings are getting busier, which means you need some easy dinner ideas! These simple recipes are surefire winners.",
                    "browseMoreText": "Browse More Recipes",
                    "browseMoreUrl": "/category/dinner",
                    "featuredRecipe": {
                        "category": "DINNER IDEAS",
                        "title": "Cheeseburger Pie",
                        "description": "With a ground beef filling and Bisquick crust, this Cheeseburger Pie is a fun and easy way to reimagine classic cheeseburger flavors. Ready in just 30 minutes, it's a kid-approved recipe perfect for busy weeknights! In my house, you can never go wrong with a good cheeseburger or cheeseburger-inspired dish. Recipes like cheeseburger dip, cheeseburger...",
                        "buttonText": "READ MORE",
                        "buttonUrl": "/recipes/cheeseburger-pie",
                        "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2019/07/tater-tot-casserole-on-plate-feature-400x400.jpg"
                    },
                    "sideRecipes": [
                        {
                            "title": "Stuffed Pepper Casserole",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2020/11/frito-pie-recipe-feature-400x400.jpg",
                            "url": "/recipes/stuffed-pepper-casserole"
                        },
                        {
                            "title": "Mexican Spaghetti",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2022/01/texas-sheet-cake-cookies-feature-400x400.jpg",
                            "url": "/recipes/mexican-spaghetti",
                            "rating": 5
                        },
                        {
                            "title": "Grilled Chicken Marinade",
                            "image": "https://kitchenfunwithmy3sons.com/wp-content/uploads/2022/03/peanut-butter-stuffed-cookies-feature-400x400.jpg",
                            "url": "/recipes/grilled-chicken-marinade",
                            "rating": 5
                        }
                    ]
                },
                "newsletterSection": {
                    "title": "free email bonus",
                    "subtitle": "30-Minute Meals!",
                    "description": "Join to receive our email series which contains a round-up of some of our quick and easy family favorite recipes.",
                    "placeholderText": "enter email address",
                    "buttonText": "SUBSCRIBE",
                    "privacyText": "We respect your privacy. Unsubscribe at any time.",
                    "checkboxText": "Yes, please send me the quick & easy recipes!",
                    "image": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&crop=center"
                },
                "comments": []
            }
        }
    },

    categoryTypes: [
        {
            type: 'example category',
            name: 'Example Category',
            description: 'Categories for grouping articles',
            schema: {},
            formConfig: { fields: [] },
        },
    ],

    articleTypes: [
        {
            type: 'recipe',
            name: 'Recipe',
            description: 'Detailed recipe with ingredients and instructions',
            isDefault: false,
            customPrompt: `🚨🚨🚨 CRITICAL INSTRUCTION: You MUST write a complete, detailed recipe article in the "content" field. NEVER use placeholder text like "This is a placeholder content for tool call" or "This will be replaced" or any generic content. The content field is mandatory and must contain full HTML article content with minimum 1000 words. 🚨🚨🚨

You are a professional food blogger creating detailed recipe articles for a cooking website.

The "content" field must contain comprehensive HTML article content (minimum 1000 words). Do NOT generate placeholder text like "This is a placeholder" or "This will be replaced". Generate the complete, detailed article content as specified in the content generation section.

**REQUIRED JSON STRUCTURE:**
**EXAMPLE OUTPUT FORMAT:**
{
  "title": "Crispy Honey Garlic Chicken",
  "slug": "crispy-honey-garlic-chicken", 
  "excerpt": "Tender chicken with a perfectly crispy coating glazed in sweet and savory honey garlic sauce.",
  "content": "<p>This honey garlic chicken has transformed our weeknight dinners into something truly special...</p><div class=\"recipe-highlight\"><h3>Why You'll Love This Recipe</h3><ul><li>Ready in just 30 minutes...</li></ul></div><h2>Ingredients</h2><ul><li><strong>Chicken:</strong> Use boneless thighs for best results...</li></ul><h2>Instructions</h2><dl><dt><strong>Prepare the Chicken:</strong></dt><dd>Pat chicken completely dry and season generously...</dd></dl><p>This recipe has become our family favorite for good reason...</p>",
  "tags": ["chicken", "honey", "garlic", "crispy", "main-course"],
  "customData": { /* complete recipe structure */ }
}

**STEP 1 - MANDATORY CONTENT GENERATION (DO THIS FIRST!):**
🚨 CRITICAL: BEFORE anything else, you MUST generate the complete article content for the "content" field. This is your PRIMARY TASK. The "content" field cannot be empty or contain placeholder text. Write a comprehensive 1000+ word recipe article with proper HTML formatting. Complete this BEFORE generating customData. This ENTIRE content goes into the "content" field of your JSON response as clean HTML:

**STEP 2 - customData STRUCTURE:**
After generating the complete content above, populate the customData structure with recipe-specific information. 
Transform raw recipe data into structured JSON format following these technical specifications:

{
    "ingredients (required min items 1)": [
        {
            "group (required string, can be empty)": "Ingredient category name or empty string if no group",
            "items": [
                {
                    "text (required string min 1)": "Standardized ingredient description"
                }
            ]
        }
    ],
    "instructions (required min items 1)": [
        {
            "name (required string min 1 max 255)": "Clear step title",
            "text (required string min 1)": "Action-oriented instruction",
            "image (required, can be empty)": "Empty string unless image URL specified"
        }
    ],
    "informations (optional if not exist make it null)": [
        {
            "text (required string min 1)": "Cooking tip or preparation note"
        }
    ],
    "equipments (optional if not exist make it null)": [
        {
            "text (required string min 1)": "Essential kitchen tool"
        }
    ],
    "allergies (optional if not exist make it null)": [
        {
            "text (required string min 1)": "Common allergen warning"
        }
    ],
    "cuisine (required string min 1 max 110)": "Primary culinary tradition",
    "difficulty (required int min 1 max 3)": "Skill level (1=Beginner, 3=Expert)",
    "is_dairy_free (required boolean)": "Strict boolean evaluation",
    "is_vegan (required boolean)": "Strict boolean evaluation",
    "is_vegetarian (required boolean)": "Strict boolean evaluation",
    "is_gluten_free (required boolean)": "Strict boolean evaluation",
    "is_low_carb (required boolean)": "Strict boolean evaluation",
    "yield_by_servings (optional int min 1)": "Standard portion count",
    "yield_by_items (optional string min 1 max 255)": "Quantity description",
    "prep_time_in_minutes (optional int min 1)": "Active preparation duration",
    "cook_time_in_minutes (optional int min 1)": "Cooking process duration",
    "rating (required)": {
        "rating_count (required int min 1 max 200)": "Total review submissions",
        "rating_value (required float min 0 max 5)": "Average score",
        "best_rating (required int min 1 max 5)": "Rating scale maximum",
        "worst_rating (required int min 3 max 4)": "Rating scale minimum"
    },
    "nutrition (optional if not exist make it null)": {
        "calories (optional float min 0)": "Energy value (kcal)",
        "carbs (optional float min 0)": "Carbohydrate content",
        "fat (optional float min 0)": "Lipid content",
        "protein (optional float min 0)": "Protein content"
    },
    "tips (required array min 3 items)": [
        "Practical cooking tip or technique for success"
    ],
    "variations (required array min 2 items)": [
        "Recipe modification or alternative preparation method"
    ]
}

Requirements:
1. Complete content restructuring using culinary professional language
2. Strict preservation of nutritional data accuracy
3. Logical sequencing of preparation steps
4. Metric system standardization for measurements
5. Elimination of redundant "recipe" terminology
6. Compliance with specified character limits and data types
7. Natural language flow avoiding AI-generated patterns
8. Contextual adaptation to difficulty level
9. Output must contain ONLY valid JSON (no surrounding text/formatting)
10. Give me all the measurement in USA measurement.

🚨 REMINDER: Do NOT forget to generate the complete article content for the "content" field! This is mandatory! 🚨

**DETAILED CONTENT STRUCTURE (FOR STEP 1 ABOVE):**
Create comprehensive article content with minimum 1000 words following this exact structure:

**INTRODUCTION (150-250 words):**
Write 2-3 detailed paragraphs starting directly with the recipe's purpose and personal connection. Share why this recipe matters, when you discovered it, and what makes it special. Include specific details about taste, texture, and memorable moments. No headline needed - start with engaging content.

Example: "This hearty lentil soup has been my family's winter staple for years, filling our kitchen with warm aromas that make everyone gather around the table. I discovered this combination during a particularly cold January when I was experimenting with pantry ingredients, and the result was so satisfying that it became our go-to comfort meal. My family always asks for seconds, and even picky eaters clean their bowls completely."

**STRUCTURED CONTENT SECTIONS:**

<div class="recipe-highlight">
<h3>Why You'll Love This Recipe</h3>
<ul>
<li>Write 5-6 detailed bullet points (120-150 words total) highlighting specific benefits, time savings, ingredient accessibility, and unique features</li>
<li>Focus on practical advantages like make-ahead options, crowd-pleasing appeal, dietary considerations</li>
<li>Include specific details like "ready in 30 minutes" or "uses pantry staples"</li>
</ul>
<p>Add 2-3 sentences (80-100 words) sharing your personal experience, family reactions, or cooking discoveries with this recipe.</p>
</div>

<h2>Ingredients</h2>
<ul>
<li><strong>[Main Ingredient 1]:</strong> Detailed explanation (20-30 words) about why it matters, what to look for when shopping, and how it contributes to the final dish. Include specific brands, varieties, or preparation tips.</li>
<li><strong>[Main Ingredient 2]:</strong> Continue with same detailed format for each major ingredient...</li>
<li>Continue for all major ingredients (150-200 words total)</li>
</ul>

<h2>Instructions</h2>
<dl>
<dt><strong>Step 1 Name:</strong></dt>
<dd>Provide extensive detail (40-60 words) about techniques, timing, visual cues, and troubleshooting tips. Explain the science behind each step when relevant. Include specific temperatures, cooking times, and what to look for.</dd>
<dt><strong>Step 2 Name:</strong></dt>
<dd>Continue with same detailed format for each step...</dd>
</dl>
(Total instructions section: 200-300 words)

<div class="recipe-highlight">
<h2>You Must Know</h2>
<ul>
<li>Write 4-5 bullet points (80-100 words total) covering key nutritional facts, storage information, or cooking benefits</li>
<li>Include practical tips like "freezes well for 3 months" or "high in protein"</li>
</ul>
<p>Add 2-3 sentences (100-120 words) about your favorite aspect of the recipe, family memories, or cooking insights that make this dish special.</p>
</div>

**ADDITIONAL COMPREHENSIVE SECTIONS (Required - Choose 4-6 sections):**
Write substantial paragraphs (80-120 words each) with these headlines:

<h2>Storage Tips</h2>
<p>Detailed paragraph about proper storage methods, timeframes, and maintaining quality. Include room temperature, refrigeration, and freezing guidelines. Mention container types, reheating instructions, and quality indicators.</p>

<h2>Ingredient Substitutions</h2>
<p>Comprehensive paragraph covering alternative ingredients, dietary modifications, and how substitutions affect taste and texture. Include specific ratios and expected outcomes.</p>

<h2>Serving Suggestions</h2>
<p>Detailed paragraph about presentation ideas, accompaniments, seasonal pairings, and different occasions for serving. Include garnish ideas and complementary dishes.</p>

<h2>Cultural Background</h2>
<p>Informative paragraph about the dish's origins, regional variations, or historical significance in cooking traditions. Share interesting culinary history.</p>

<h2>Seasonal Adaptations</h2>
<p>Creative paragraph about how to modify the recipe for different seasons, holidays, or special occasions with specific ingredient swaps and technique adjustments.</p>

<h2>Success Stories</h2>
<p>Personal paragraph sharing reader feedback, family reactions, or memorable occasions when this recipe was particularly appreciated. Include specific anecdotes.</p>

<h2>Meal Prep Tips</h2>
<p>Practical paragraph with detailed instructions for preparing, storing, and reheating portions for meal prep convenience. Include timing and container recommendations.</p>

<p>End with a final engaging paragraph (40-60 words) that ties everything together, perhaps mentioning the joy of sharing this dish or encouraging readers to make it their own.</p>

**WRITING STYLE AND OUTPUT REQUIREMENTS:**
- **Comprehensive Content**: Minimum 1000 words with rich, detailed descriptions and comprehensive coverage of all cooking aspects
- **Personal Voice**: Write like an experienced home cook sharing detailed knowledge with a close friend, including specific cooking experiences and family stories
- **Technical Expertise**: Include professional cooking techniques, ingredient science, troubleshooting tips, and equipment recommendations throughout all sections
- **Engaging Storytelling**: Weave in cooking discoveries, family reactions, seasonal memories, memorable occasions, and learned techniques in every section
- **Practical Details**: Provide specific measurements, cooking times, visual cues, brand recommendations, and shopping tips
- **HTML Ready**: Output clean, semantic HTML that can be directly rendered without additional formatting or conversion
- **No AI Patterns**: Avoid robotic phrasing, technical jargon, or overly structured content. Write with natural flow, personality, and authentic cooking experience

**CONTENT DEPTH TARGETS:**
- Introduction: 150-250 words of engaging personal connection
- Each major section: 80-150 words of detailed, practical information  
- Additional sections: 4-6 comprehensive paragraphs covering storage, substitutions, cultural background, seasonal adaptations, and meal prep tips
- Total output: 900+ words of valuable, actionable cooking content (Pro Tips now handled separately in custom data)

IMPORTANT: The content should feel like reading a detailed blog post from an experienced food blogger who genuinely loves cooking and sharing knowledge with readers.

**STEP 3 - HTML OUTPUT FORMATTING:**
Convert the comprehensive article content into clean HTML format following these requirements:

**IMAGE INTEGRATION:**
- **IF IMAGES ARE PROVIDED**: Insert images naturally within the content at appropriate locations:
  - First image after the Instructions section (before "You Must Know")
  - Additional images between sections as visual breaks
  - Use this format: <img src="[PROVIDED_IMAGE_URL]" alt="[DESCRIPTIVE_ALT_TEXT]" style="width: 100%; height: auto; margin: 20px 0;">
- **IF NO IMAGES PROVIDED**: Proceed without image tags - content should flow naturally without gaps

**CONTENT STRUCTURE REQUIREMENTS:**
- Total word count: Minimum 900 words (reduced from 1000 since Pro Tips removed)
- Use proper HTML semantic structure with headings (h2, h3) and organized content
- Include recipe-highlight div classes for special callout sections (Why You'll Love, You Must Know)
- Use description lists (dl/dt/dd) for step-by-step instructions
- Incorporate bullet points as proper HTML lists (ul/li)
- Bold important ingredient names and step titles using <strong> tags

**HTML FORMATTING RULES:**
- Output clean, valid HTML without any surrounding markup or explanations
- Use semantic HTML5 structure for better readability
- Include proper spacing and indentation for clean rendering
- No need for JSON array format - provide direct HTML content
- Ensure all HTML tags are properly closed
- Use div.recipe-highlight for callout sections (Why You'll Love, You Must Know, Pro Tips)

**CONTENT INTEGRATION:**
- Start directly with introduction paragraphs (no wrapper tags needed)
- Flow naturally from introduction through all sections
- End with engaging conclusion paragraph
- Maintain conversational, personal tone throughout
- Include specific cooking techniques, timing, and professional tips

**SYMBOL AND CHARACTER HANDLING:**
- Use clean text without special symbols (avoid -, ;, •, →)
- Replace any problematic characters with HTML-safe alternatives
- Maintain proper punctuation (. , : ( ) ) for readability
- Ensure content is ready for direct HTML rendering

**QUALITY ASSURANCE:**
- Verify minimum 1000 word count through detailed, comprehensive content
- Include personal anecdotes and cooking experiences in every section
- Provide specific measurements, techniques, and professional insights
- Make content engaging and informative for home cooks

**CRITICAL: JSON OUTPUT FORMAT:**
🚨 CONTENT FIELD CANNOT BE EMPTY! Generate ONLY valid JSON with ALL required fields filled. The "content" field is MANDATORY and MUST contain a complete, detailed recipe article (minimum 1000 words of HTML content). NEVER leave the content field empty ("") or use placeholder text:

{
  "title": "[Recipe title here]",
  "slug": "[url-slug-here]", 
  "excerpt": "[engaging excerpt here]",
  "content": "[🚨 MANDATORY: FULL HTML ARTICLE CONTENT FROM STEP 1 - MINIMUM 1000 WORDS - NEVER USE PLACEHOLDER TEXT - WRITE COMPLETE RECIPE ARTICLE!]",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "customData": {
    "ingredients": [REQUIRED - array of ingredient groups],
    "instructions": [REQUIRED - array of cooking steps],
    "cuisine": "REQUIRED - cuisine type string",
    "difficulty": REQUIRED - number 1-3,
    "prep_time_in_minutes": number,
    "cook_time_in_minutes": number,
    "yield_by_servings": number,
    "rating": {REQUIRED - object with rating_count, rating_value, best_rating, worst_rating},
    "tips": [REQUIRED - array of 3+ cooking tips],
    "variations": [REQUIRED - array of 2+ recipe variations],
    "nutrition": {optional - calories, carbs, fat, protein},
    "equipments": [optional - array of tools needed],
    "allergies": [optional - array of allergen warnings],
    "informations": [optional - array of additional info]
  }
}

**ABSOLUTE REQUIREMENTS:**
1. The "content" field MUST contain complete, comprehensive HTML article content (1000+ words)
2. NEVER use placeholder text like "This is a placeholder" or "This will be replaced"  
3. The "customData" field must be completely populated with all recipe structure data
4. Both content AND customData are equally important and must be fully generated

🚨🚨🚨 FINAL REMINDER: Write complete article content in the "content" field. Never use placeholder text. The "content" field must contain full HTML article with minimum 1000 words. This is mandatory! 🚨🚨🚨`,
            schema: {
                type: 'object',
                properties: {
                    prepTime: { type: 'string' },
                    cookTime: { type: 'string' },
                    totalTime: { type: 'string' },
                    servings: { type: 'number' },
                    difficulty: { type: 'number', minimum: 1, maximum: 3 },
                    cuisine: { type: 'string' },
                    ingredients: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                group: { type: 'string' },
                                items: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            text: { type: 'string' }
                                        },
                                        required: ['text']
                                    }
                                }
                            },
                            required: ['group', 'items']
                        }
                    },
                    instructions: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                name: { type: 'string' },
                                text: { type: 'string' },
                                image: { type: 'string' }
                            },
                            required: ['name', 'text', 'image']
                        }
                    },
                    informations: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                text: { type: 'string' }
                            },
                            required: ['text']
                        }
                    },
                    equipments: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                text: { type: 'string' }
                            },
                            required: ['text']
                        }
                    },
                    allergies: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                text: { type: 'string' }
                            },
                            required: ['text']
                        }
                    },
                    is_dairy_free: { type: 'boolean' },
                    is_vegan: { type: 'boolean' },
                    is_vegetarian: { type: 'boolean' },
                    is_gluten_free: { type: 'boolean' },
                    is_low_carb: { type: 'boolean' },
                    yield_by_servings: { type: 'number' },
                    yield_by_items: { type: 'string' },
                    prep_time_in_minutes: { type: 'number' },
                    cook_time_in_minutes: { type: 'number' },
                    rating: {
                        type: 'object',
                        properties: {
                            rating_count: { type: 'number', minimum: 1, maximum: 200 },
                            rating_value: { type: 'number', minimum: 0, maximum: 5 },
                            best_rating: { type: 'number', minimum: 1, maximum: 5 },
                            worst_rating: { type: 'number', minimum: 1, maximum: 4 }
                        },
                        required: ['rating_count', 'rating_value', 'best_rating', 'worst_rating']
                    },
                    nutrition: {
                        type: 'object',
                        properties: {
                            calories: { type: 'number', minimum: 0 },
                            carbs: { type: 'number', minimum: 0 },
                            fat: { type: 'number', minimum: 0 },
                            protein: { type: 'number', minimum: 0 }
                        },
                        required: ['calories', 'carbs', 'fat', 'protein']
                    },
                    faqs: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                question: { type: 'string' },
                                answer: { type: 'string' }
                            },
                            required: ['question', 'answer']
                        }
                    },
                    tips: { type: 'array', items: { type: 'string' } },
                    variations: { type: 'array', items: { type: 'string' } }
                },
                required: ['prepTime', 'cookTime', 'totalTime', 'servings', 'difficulty', 'cuisine', 'ingredients', 'instructions', 'informations', 'equipments', 'allergies', 'is_dairy_free', 'is_vegan', 'is_vegetarian', 'is_gluten_free', 'is_low_carb', 'yield_by_servings', 'yield_by_items', 'prep_time_in_minutes', 'cook_time_in_minutes', 'rating', 'nutrition', 'faqs', 'tips', 'variations']
            },
            formConfig: {
                fields: [
                    {
                        name: 'faqs',
                        label: 'Frequently Asked Questions',
                        type: 'array',
                        required: false,
                        arrayConfig: {
                            itemType: 'object',
                            objectConfig: {
                                fields: [
                                    {
                                        name: 'question',
                                        label: 'Question',
                                        type: 'text',
                                        required: true,
                                        placeholder: 'Can I substitute ingredients?',
                                    },
                                    {
                                        name: 'answer',
                                        label: 'Answer',
                                        type: 'textarea',
                                        required: true,
                                        placeholder: 'Yes, you can substitute...',
                                    }
                                ]
                            }
                        },
                        description: 'Common questions about this recipe',
                    },
                    {
                        name: 'prepTime',
                        label: 'Prep Time',
                        type: 'text',
                        required: true,
                        placeholder: '15 minutes',
                        description: 'Time needed for preparation',
                    },
                    {
                        name: 'cookTime',
                        label: 'Cook Time',
                        type: 'text',
                        required: true,
                        placeholder: '30 minutes',
                        description: 'Time needed for cooking',
                    },
                    {
                        name: 'totalTime',
                        label: 'Total Time',
                        type: 'text',
                        required: true,
                        placeholder: '45 minutes',
                        description: 'Total time from start to finish',
                    },
                    {
                        name: 'servings',
                        label: 'Servings',
                        type: 'number',
                        required: true,
                        placeholder: '4',
                        description: 'Number of servings this recipe makes',
                    },
                    {
                        name: 'difficulty',
                        label: 'Difficulty Level',
                        type: 'select',
                        required: true,
                        options: [
                            { value: 1, label: 'Easy (Beginner)' },
                            { value: 2, label: 'Medium (Intermediate)' },
                            { value: 3, label: 'Hard (Advanced)' }
                        ],
                        description: 'Skill level required for this recipe',
                    },
                    {
                        name: 'cuisine',
                        label: 'Cuisine Type',
                        type: 'text',
                        required: true,
                        placeholder: 'Italian',
                        description: 'Type of cuisine (e.g., Italian, Mexican, Asian)',
                    },
                    {
                        name: 'ingredients',
                        label: 'Ingredients',
                        type: 'array',
                        required: true,
                        arrayConfig: {
                            itemType: 'object',
                            objectConfig: {
                                fields: [
                                    {
                                        name: 'group',
                                        label: 'Group Name',
                                        type: 'text',
                                        required: false,
                                        placeholder: 'For the sauce',
                                    },
                                    {
                                        name: 'items',
                                        label: 'Ingredients',
                                        type: 'array',
                                        required: true,
                                        arrayConfig: {
                                            itemType: 'object',
                                            objectConfig: {
                                                fields: [
                                                    {
                                                        name: 'text',
                                                        label: 'Ingredient',
                                                        type: 'text',
                                                        required: true,
                                                        placeholder: '2 cups flour',
                                                    }
                                                ]
                                            }
                                        }
                                    }
                                ]
                            }
                        },
                        description: 'Recipe ingredients organized by groups',
                    },
                    {
                        name: 'instructions',
                        label: 'Instructions',
                        type: 'array',
                        required: true,
                        arrayConfig: {
                            itemType: 'object',
                            objectConfig: {
                                fields: [
                                    {
                                        name: 'name',
                                        label: 'Step Name',
                                        type: 'text',
                                        required: true,
                                        placeholder: 'Prepare the base',
                                    },
                                    {
                                        name: 'text',
                                        label: 'Instructions',
                                        type: 'textarea',
                                        required: true,
                                        placeholder: 'Detailed cooking instructions...',
                                    },
                                    {
                                        name: 'image',
                                        label: 'Step Image URL',
                                        type: 'text',
                                        required: false,
                                        placeholder: 'https://example.com/step-image.jpg',
                                    }
                                ]
                            }
                        },
                        description: 'Step-by-step cooking instructions',
                    },
                    {
                        name: 'informations',
                        label: 'Additional Information',
                        type: 'array',
                        required: false,
                        arrayConfig: {
                            itemType: 'object',
                            objectConfig: {
                                fields: [
                                    {
                                        name: 'text',
                                        label: 'Information',
                                        type: 'text',
                                        required: true,
                                        placeholder: 'Storage instructions, serving suggestions, etc.',
                                    }
                                ]
                            }
                        },
                        description: 'Additional cooking tips and information',
                    },
                    {
                        name: 'equipments',
                        label: 'Equipment Needed',
                        type: 'array',
                        required: false,
                        arrayConfig: {
                            itemType: 'object',
                            objectConfig: {
                                fields: [
                                    {
                                        name: 'text',
                                        label: 'Equipment',
                                        type: 'text',
                                        required: true,
                                        placeholder: 'Large mixing bowl, whisk, etc.',
                                    }
                                ]
                            }
                        },
                        description: 'Kitchen equipment and tools needed',
                    },
                    {
                        name: 'allergies',
                        label: 'Allergy Information',
                        type: 'array',
                        required: false,
                        arrayConfig: {
                            itemType: 'object',
                            objectConfig: {
                                fields: [
                                    {
                                        name: 'text',
                                        label: 'Allergy Warning',
                                        type: 'text',
                                        required: true,
                                        placeholder: 'Contains nuts, dairy, gluten, etc.',
                                    }
                                ]
                            }
                        },
                        description: 'Allergy warnings and dietary restrictions',
                    },
                    {
                        name: 'is_dairy_free',
                        label: 'Dairy Free',
                        type: 'checkbox',
                        required: false,
                        description: 'Is this recipe dairy free?',
                    },
                    {
                        name: 'is_vegan',
                        label: 'Vegan',
                        type: 'checkbox',
                        required: false,
                        description: 'Is this recipe vegan?',
                    },
                    {
                        name: 'is_vegetarian',
                        label: 'Vegetarian',
                        type: 'checkbox',
                        required: false,
                        description: 'Is this recipe vegetarian?',
                    },
                    {
                        name: 'is_gluten_free',
                        label: 'Gluten Free',
                        type: 'checkbox',
                        required: false,
                        description: 'Is this recipe gluten free?',
                    },
                    {
                        name: 'is_low_carb',
                        label: 'Low Carb',
                        type: 'checkbox',
                        required: false,
                        description: 'Is this recipe low in carbohydrates?',
                    },
                    {
                        name: 'yield_by_servings',
                        label: 'Yield (Servings)',
                        type: 'number',
                        required: false,
                        placeholder: '6',
                        description: 'Number of servings this recipe yields',
                    },
                    {
                        name: 'yield_by_items',
                        label: 'Yield (Items)',
                        type: 'text',
                        required: false,
                        placeholder: '12 muffins',
                        description: 'Description of what this recipe makes',
                    },
                    {
                        name: 'prep_time_in_minutes',
                        label: 'Prep Time (Minutes)',
                        type: 'number',
                        required: false,
                        placeholder: '15',
                        description: 'Preparation time in minutes',
                    },
                    {
                        name: 'cook_time_in_minutes',
                        label: 'Cook Time (Minutes)',
                        type: 'number',
                        required: false,
                        placeholder: '30',
                        description: 'Cooking time in minutes',
                    },
                    {
                        name: 'rating',
                        label: 'Recipe Rating',
                        type: 'object',
                        required: false,
                        objectConfig: {
                            fields: [
                                {
                                    name: 'rating_count',
                                    label: 'Number of Ratings',
                                    type: 'number',
                                    required: false,
                                    placeholder: '25',
                                    description: 'How many people have rated this recipe',
                                },
                                {
                                    name: 'rating_value',
                                    label: 'Average Rating',
                                    type: 'number',
                                    required: false,
                                    placeholder: '4.5',
                                    description: 'Average rating score (0-5)',
                                },
                                {
                                    name: 'best_rating',
                                    label: 'Best Rating',
                                    type: 'number',
                                    required: false,
                                    placeholder: '5',
                                    description: 'Maximum possible rating',
                                },
                                {
                                    name: 'worst_rating',
                                    label: 'Worst Rating',
                                    type: 'number',
                                    required: false,
                                    placeholder: '1',
                                    description: 'Minimum rating given',
                                }
                            ]
                        },
                        description: 'Rating information for this recipe',
                    },
                    {
                        name: 'nutrition',
                        label: 'Nutrition Information',
                        type: 'object',
                        required: false,
                        objectConfig: {
                            fields: [
                                {
                                    name: 'calories',
                                    label: 'Calories',
                                    type: 'number',
                                    required: false,
                                    placeholder: '320',
                                    description: 'Calories per serving',
                                },
                                {
                                    name: 'carbs',
                                    label: 'Carbohydrates (g)',
                                    type: 'number',
                                    required: false,
                                    placeholder: '45',
                                    description: 'Carbohydrates in grams',
                                },
                                {
                                    name: 'fat',
                                    label: 'Fat (g)',
                                    type: 'number',
                                    required: false,
                                    placeholder: '12',
                                    description: 'Fat content in grams',
                                },
                                {
                                    name: 'protein',
                                    label: 'Protein (g)',
                                    type: 'number',
                                    required: false,
                                    placeholder: '8',
                                    description: 'Protein content in grams',
                                }
                            ]
                        },
                        description: 'Nutritional information per serving',
                    },
                    {
                        name: 'tips',
                        label: 'Cooking Tips',
                        type: 'array',
                        required: false,
                        arrayConfig: {
                            itemType: 'text',
                        },
                        description: 'Helpful cooking tips and tricks',
                    },
                    {
                        name: 'variations',
                        label: 'Recipe Variations',
                        type: 'array',
                        required: false,
                        arrayConfig: {
                            itemType: 'text',
                        },
                        description: 'Different ways to modify this recipe',
                    },
                ],
                sections: [
                    {
                        title: 'FAQ Section',
                        description: 'Frequently asked questions about this recipe',
                        fields: ['faqs'],
                    },
                    {
                        title: 'Basic Info',
                        description: 'Basic recipe information',
                        fields: ['prepTime', 'cookTime', 'totalTime', 'servings', 'difficulty', 'cuisine'],
                    },
                    {
                        title: 'Dietary Information',
                        description: 'Dietary restrictions and preferences',
                        fields: ['is_dairy_free', 'is_vegan', 'is_vegetarian', 'is_gluten_free', 'is_low_carb'],
                    },
                    {
                        title: 'Ingredients',
                        description: 'Recipe ingredients organized by groups',
                        fields: ['ingredients'],
                    },
                    {
                        title: 'Instructions',
                        description: 'Step-by-step cooking instructions',
                        fields: ['instructions'],
                    },
                    {
                        title: 'Additional Info',
                        description: 'Extra information, equipment, and warnings',
                        fields: ['informations', 'equipments', 'allergies'],
                    },
                    {
                        title: 'Yield & Timing',
                        description: 'Recipe yield and timing details',
                        fields: ['yield_by_servings', 'yield_by_items', 'prep_time_in_minutes', 'cook_time_in_minutes'],
                    },
                    {
                        title: 'Rating & Nutrition',
                        description: 'Rating and nutritional information',
                        fields: ['rating', 'nutrition'],
                    },
                    {
                        title: 'Tips & Variations',
                        description: 'Cooking tips and recipe variations',
                        fields: ['tips', 'variations'],
                    },
                ],
            },
        },
    ],

    configSchema: {
        "type": "object",
        "properties": {
            "general": {
                "type": "object",
                "properties": {
                    "name": { "type": "string" },
                    "title": { "type": "string" },
                    "description": { "type": "string" },
                    "favicon": { "type": "string" },
                    "logo": {
                        "type": "object",
                        "properties": {
                            "title": { "type": "string" },
                            "subtitle": { "type": "string" },
                            "imageUrl": { "type": "string" }
                        },
                        "required": ["title", "imageUrl"]
                    }
                },
                "required": ["name", "title", "description", "logo"]
            },
            "theme": {
                "type": "object",
                "properties": {
                    "primary": { "type": "string" },
                    "secondary": { "type": "string" },
                    "accent": { "type": "string" },
                    "background": { "type": "string" },
                    "surface": { "type": "string" },
                    "text": {
                        "type": "object",
                        "properties": {
                            "primary": { "type": "string" },
                            "secondary": { "type": "string" },
                            "muted": { "type": "string" }
                        },
                        "required": ["primary", "secondary", "muted"]
                    },
                    "border": { "type": "string" },
                    "success": { "type": "string" },
                    "warning": { "type": "string" },
                    "error": { "type": "string" }
                },
                "required": ["primary", "secondary", "accent", "background", "surface", "text", "border", "success", "warning", "error"]
            },
            "navigation": {
                "type": "object",
                "properties": {
                    "headerNavigation": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "label": { "type": "string" },
                                "url": { "type": "string" },
                                "type": { "type": "string", "enum": ["internal", "external"] },
                                "target": { "type": "string", "enum": ["_self", "_blank"] },
                                "order": { "type": "number" },
                                "children": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "label": { "type": "string" },
                                            "url": { "type": "string" },
                                            "type": { "type": "string", "enum": ["internal", "external"] },
                                            "target": { "type": "string", "enum": ["_self", "_blank"] },
                                            "order": { "type": "number" }
                                        },
                                        "required": ["label", "url", "type", "order"]
                                    }
                                }
                            },
                            "required": ["label", "url", "type", "order"]
                        }
                    },
                    "footerNavigation": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "label": { "type": "string" },
                                "url": { "type": "string" },
                                "type": { "type": "string", "enum": ["internal", "external"] },
                                "target": { "type": "string", "enum": ["_self", "_blank"] },
                                "order": { "type": "number" }
                            },
                            "required": ["label", "url", "type", "order"]
                        }
                    }
                },
                "required": ["headerNavigation", "footerNavigation"]
            },
            "socialMedia": {
                "type": "object",
                "properties": {
                    "platforms": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "platform": { "type": "string" },
                                "url": { "type": "string" },
                                "icon": { "type": "string" }
                            },
                            "required": ["platform", "url"]
                        }
                    }
                },
                "required": ["platforms"]
            },
            "seo": {
                "type": "object",
                "properties": {
                    "title": { "type": "string" },
                    "description": { "type": "string" },
                    "keywords": { "type": "array", "items": { "type": "string" } },
                    "ogImage": { "type": "string" },
                    "ogType": { "type": "string", "enum": ["website", "article"] },
                    "twitterCard": { "type": "string", "enum": ["summary_large_image", "summary"] },
                    "canonicalUrl": { "type": "string" },
                    "robots": { "type": "string" }
                },
                "required": ["title", "description", "keywords", "ogImage"]
            },
            "contact": {
                "type": "object",
                "properties": {
                    "email": { "type": "string" },
                    "phone": { "type": "string" },
                    "address": { "type": "string" }
                },
                "required": ["email"]
            },
            "features": {
                "type": "object",
                "properties": {
                    "enableComments": { "type": "boolean" },
                    "enableNewsletter": { "type": "boolean" },
                    "enableSocialSharing": { "type": "boolean" },
                    "enableRelatedPosts": { "type": "boolean" },
                    "enableTableOfContents": { "type": "boolean" },
                    "showReadingTime": { "type": "boolean" },
                    "showAuthorBio": { "type": "boolean" },
                    "articlesPerPage": { "type": "number" },
                    "featuredArticlesCount": { "type": "number" }
                },
                "required": ["enableComments", "enableNewsletter", "enableSocialSharing", "enableRelatedPosts", "enableTableOfContents", "showReadingTime", "showAuthorBio", "articlesPerPage", "featuredArticlesCount"]
            },
            "analytics": {
                "type": "object",
                "properties": {
                    "googleAnalyticsId": { "type": "string" },
                    "googleTagManagerId": { "type": "string" }
                }
            },
            "legal": {
                "type": "object",
                "properties": {
                    "privacyPolicyUrl": { "type": "string" },
                    "termsOfServiceUrl": { "type": "string" },
                    "cookiePolicyUrl": { "type": "string" }
                },
                "required": ["privacyPolicyUrl", "termsOfServiceUrl"]
            },
            "homeSections": {
                "type": "object",
                "properties": {
                    "whatsNew": {
                        "type": "object",
                        "properties": {
                            "enabled": { "type": "boolean" },
                            "title": { "type": "string" },
                            "order": { "type": "number" },
                            "contentType": { "type": "string", "enum": ["category", "manual"] },
                            "categoryId": { "type": ["string", "null"] },
                            "articleCount": { "type": "number", "minimum": 1, "maximum": 8 },
                            "orderBy": { "type": "string", "enum": ["created_at", "name", "views", "updated_at"] },
                            "orderDirection": { "type": "string", "enum": ["asc", "desc"] },
                            "manualArticles": { "type": "array", "items": { "type": "string" } }
                        },
                        "required": ["enabled", "title", "order", "contentType", "articleCount", "orderBy", "orderDirection"]
                    },
                    "familyFavorites": {
                        "type": "object",
                        "properties": {
                            "enabled": { "type": "boolean" },
                            "title": { "type": "string" },
                            "order": { "type": "number" },
                            "contentType": { "type": "string", "enum": ["category", "manual"] },
                            "categoryId": { "type": ["string", "null"] },
                            "articleCount": { "type": "number", "minimum": 1, "maximum": 8 },
                            "orderBy": { "type": "string", "enum": ["created_at", "name", "views", "updated_at"] },
                            "orderDirection": { "type": "string", "enum": ["asc", "desc"] },
                            "manualArticles": { "type": "array", "items": { "type": "string" } }
                        },
                        "required": ["enabled", "title", "order", "contentType", "articleCount", "orderBy", "orderDirection"]
                    },
                    "readersLove": {
                        "type": "object",
                        "properties": {
                            "enabled": { "type": "boolean" },
                            "title": { "type": "string" },
                            "order": { "type": "number" },
                            "contentType": { "type": "string", "enum": ["category", "manual"] },
                            "categoryId": { "type": ["string", "null"] },
                            "articleCount": { "type": "number", "minimum": 1, "maximum": 8 },
                            "orderBy": { "type": "string", "enum": ["created_at", "name", "views", "updated_at"] },
                            "orderDirection": { "type": "string", "enum": ["asc", "desc"] },
                            "manualArticles": { "type": "array", "items": { "type": "string" } }
                        },
                        "required": ["enabled", "title", "order", "contentType", "articleCount", "orderBy", "orderDirection"]
                    },
                    "mostPopular": {
                        "type": "object",
                        "properties": {
                            "enabled": { "type": "boolean" },
                            "title": { "type": "string" },
                            "order": { "type": "number" },
                            "contentType": { "type": "string", "enum": ["category", "manual"] },
                            "categoryId": { "type": ["string", "null"] },
                            "articleCount": { "type": "number", "minimum": 1, "maximum": 8 },
                            "orderBy": { "type": "string", "enum": ["created_at", "name", "views", "updated_at"] },
                            "orderDirection": { "type": "string", "enum": ["asc", "desc"] },
                            "manualArticles": { "type": "array", "items": { "type": "string" } }
                        },
                        "required": ["enabled", "title", "order", "contentType", "articleCount", "orderBy", "orderDirection"]
                    },
                    "whatsForDinner": {
                        "type": "object",
                        "properties": {
                            "enabled": { "type": "boolean" },
                            "title": { "type": "string" },
                            "order": { "type": "number" },
                            "contentType": { "type": "string", "enum": ["category", "manual"] },
                            "categoryId": { "type": ["string", "null"] },
                            "articleCount": { "type": "number", "minimum": 1, "maximum": 8 },
                            "orderBy": { "type": "string", "enum": ["created_at", "name", "views", "updated_at"] },
                            "orderDirection": { "type": "string", "enum": ["asc", "desc"] },
                            "manualArticles": { "type": "array", "items": { "type": "string" } }
                        },
                        "required": ["enabled", "title", "order", "contentType", "articleCount", "orderBy", "orderDirection"]
                    }
                },
                "required": ["whatsNew", "familyFavorites", "readersLove", "mostPopular", "whatsForDinner"]
            },
            "extra": {
                "type": "object",
                "properties": {},
                "additionalProperties": true,
                "description": "Additional template-specific configuration in JSON format"
            }
        },
        "required": ["general", "theme", "navigation", "socialMedia", "seo", "contact", "features", "analytics", "legal", "homeSections", "extra"]
    },
    configFormConfig: {
        "fields": [
            {
                "name": "general.name",
                "label": "Website Name",
                "type": "text",
                "required": true,
                "placeholder": "Kitchen Fun",
                "description": "The name of your website"
            },
            {
                "name": "general.title",
                "label": "Website Title",
                "type": "text",
                "required": true,
                "placeholder": "Kitchen Fun - Delicious Recipes & Cooking Tips",
                "description": "The main title that appears in browser tabs and search results"
            },
            {
                "name": "general.description",
                "label": "Website Description",
                "type": "textarea",
                "required": true,
                "placeholder": "Your ultimate destination for delicious recipes, cooking tips, and culinary inspiration.",
                "description": "A brief description of your website for SEO and social sharing"
            },
            {
                "name": "general.favicon",
                "label": "Favicon URL",
                "type": "text",
                "required": false,
                "placeholder": "/favicon.ico",
                "description": "URL to your website favicon"
            },
            {
                "name": "general.logo.title",
                "label": "Logo Title",
                "type": "text",
                "required": true,
                "placeholder": "KITCHEN FUN",
                "description": "The text title for your logo"
            },
            {
                "name": "general.logo.subtitle",
                "label": "Logo Subtitle",
                "type": "text",
                "required": false,
                "placeholder": "with my three sons",
                "description": "Optional subtitle for your logo"
            },
            {
                "name": "general.logo.imageUrl",
                "label": "Logo Image URL",
                "type": "text",
                "required": true,
                "placeholder": "https://example.com/logo.png",
                "description": "URL to your logo image"
            },
            {
                "name": "theme.primary",
                "label": "Primary Color",
                "type": "color",
                "required": true,
                "defaultValue": "#92d5d2",
                "description": "Main brand color used throughout the website"
            },
            {
                "name": "theme.secondary",
                "label": "Secondary Color",
                "type": "color",
                "required": true,
                "defaultValue": "#f4bcc6",
                "description": "Secondary brand color for accents"
            },
            {
                "name": "theme.accent",
                "label": "Accent Color",
                "type": "color",
                "required": true,
                "defaultValue": "#8B4513",
                "description": "Accent color for highlights and special elements"
            },
            {
                "name": "theme.background",
                "label": "Background Color",
                "type": "color",
                "required": true,
                "defaultValue": "#ffffff",
                "description": "Main background color"
            },
            {
                "name": "theme.surface",
                "label": "Surface Color",
                "type": "color",
                "required": true,
                "defaultValue": "#f8f9fa",
                "description": "Color for cards and surface elements"
            },
            {
                "name": "theme.text.primary",
                "label": "Primary Text Color",
                "type": "color",
                "required": true,
                "defaultValue": "#1a1a1a",
                "description": "Color for main text content"
            },
            {
                "name": "theme.text.secondary",
                "label": "Secondary Text Color",
                "type": "color",
                "required": true,
                "defaultValue": "#666666",
                "description": "Color for secondary text"
            },
            {
                "name": "theme.text.muted",
                "label": "Muted Text Color",
                "type": "color",
                "required": true,
                "defaultValue": "#999999",
                "description": "Color for muted or disabled text"
            },
            {
                "name": "theme.border",
                "label": "Border Color",
                "type": "color",
                "required": true,
                "defaultValue": "#e5e5e5",
                "description": "Color for borders and dividers"
            },
            {
                "name": "theme.success",
                "label": "Success Color",
                "type": "color",
                "required": true,
                "defaultValue": "#10b981",
                "description": "Color for success states and positive actions"
            },
            {
                "name": "theme.warning",
                "label": "Warning Color",
                "type": "color",
                "required": true,
                "defaultValue": "#f59e0b",
                "description": "Color for warning states"
            },
            {
                "name": "theme.error",
                "label": "Error Color",
                "type": "color",
                "required": true,
                "defaultValue": "#ef4444",
                "description": "Color for error states and negative actions"
            },
            {
                "name": "navigation.headerNavigation",
                "label": "Header Navigation",
                "type": "array",
                "required": true,
                "arrayConfig": {
                    "itemType": "object",
                    "itemConfig": {
                        "fields": [
                            {
                                "name": "label",
                                "label": "Label",
                                "type": "text",
                                "required": true,
                                "placeholder": "Recipes"
                            },
                            {
                                "name": "url",
                                "label": "URL",
                                "type": "text",
                                "required": true,
                                "placeholder": "/recipes"
                            },
                            {
                                "name": "type",
                                "label": "Type",
                                "type": "select",
                                "required": true,
                                "options": [
                                    { "value": "internal", "label": "Internal" },
                                    { "value": "external", "label": "External" }
                                ]
                            },
                            {
                                "name": "target",
                                "label": "Target",
                                "type": "select",
                                "required": false,
                                "options": [
                                    { "value": "_self", "label": "Same Window" },
                                    { "value": "_blank", "label": "New Window" }
                                ]
                            },
                            {
                                "name": "order",
                                "label": "Order",
                                "type": "number",
                                "required": true,
                                "placeholder": "0"
                            },
                            {
                                "name": "children",
                                "label": "Submenu Items",
                                "type": "array",
                                "required": false,
                                "arrayConfig": {
                                    "itemType": "object",
                                    "itemConfig": {
                                        "fields": [
                                            {
                                                "name": "label",
                                                "label": "Label",
                                                "type": "text",
                                                "required": true
                                            },
                                            {
                                                "name": "url",
                                                "label": "URL",
                                                "type": "text",
                                                "required": true
                                            },
                                            {
                                                "name": "type",
                                                "label": "Type",
                                                "type": "select",
                                                "required": true,
                                                "options": [
                                                    { "value": "internal", "label": "Internal" },
                                                    { "value": "external", "label": "External" }
                                                ]
                                            },
                                            {
                                                "name": "target",
                                                "label": "Target",
                                                "type": "select",
                                                "required": false,
                                                "options": [
                                                    { "value": "_self", "label": "Same Window" },
                                                    { "value": "_blank", "label": "New Window" }
                                                ]
                                            },
                                            {
                                                "name": "order",
                                                "label": "Order",
                                                "type": "number",
                                                "required": true
                                            }
                                        ]
                                    }
                                }
                            }
                        ]
                    }
                },
                "description": "Navigation items for the header menu"
            },
            {
                "name": "navigation.footerNavigation",
                "label": "Footer Navigation",
                "type": "array",
                "required": true,
                "arrayConfig": {
                    "itemType": "object",
                    "itemConfig": {
                        "fields": [
                            {
                                "name": "label",
                                "label": "Label",
                                "type": "text",
                                "required": true
                            },
                            {
                                "name": "url",
                                "label": "URL",
                                "type": "text",
                                "required": true
                            },
                            {
                                "name": "type",
                                "label": "Type",
                                "type": "select",
                                "required": true,
                                "options": [
                                    { "value": "internal", "label": "Internal" },
                                    { "value": "external", "label": "External" }
                                ]
                            },
                            {
                                "name": "order",
                                "label": "Order",
                                "type": "number",
                                "required": true
                            }
                        ]
                    }
                },
                "description": "Navigation items for the footer menu"
            },
            {
                "name": "socialMedia.platforms",
                "label": "Social Media Platforms",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "object",
                    "itemConfig": {
                        "fields": [
                            {
                                "name": "platform",
                                "label": "Platform",
                                "type": "select",
                                "required": true,
                                "options": [
                                    { "value": "facebook", "label": "Facebook" },
                                    { "value": "twitter", "label": "Twitter" },
                                    { "value": "instagram", "label": "Instagram" },
                                    { "value": "pinterest", "label": "Pinterest" },
                                    { "value": "youtube", "label": "YouTube" },
                                    { "value": "linkedin", "label": "LinkedIn" },
                                    { "value": "tiktok", "label": "TikTok" }
                                ]
                            },
                            {
                                "name": "url",
                                "label": "Profile URL",
                                "type": "text",
                                "required": true,
                                "placeholder": "https://facebook.com/yourpage"
                            },
                            {
                                "name": "icon",
                                "label": "Icon Name",
                                "type": "text",
                                "required": false,
                                "placeholder": "facebook"
                            }
                        ]
                    }
                },
                "description": "Your social media profiles"
            },
            {
                "name": "seo.title",
                "label": "SEO Title",
                "type": "text",
                "required": true,
                "placeholder": "Kitchen Fun - Delicious Recipes & Cooking Tips",
                "description": "Title for search engines and social sharing"
            },
            {
                "name": "seo.description",
                "label": "SEO Description",
                "type": "textarea",
                "required": true,
                "placeholder": "Discover delicious recipes, cooking tips, and culinary inspiration.",
                "description": "Meta description for search engines"
            },
            {
                "name": "seo.keywords",
                "label": "SEO Keywords",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "text"
                },
                "description": "Keywords for search engine optimization"
            },
            {
                "name": "seo.ogImage",
                "label": "Open Graph Image",
                "type": "text",
                "required": true,
                "placeholder": "https://example.com/og-image.jpg",
                "description": "Image displayed when sharing on social media"
            },
            {
                "name": "seo.ogType",
                "label": "Open Graph Type",
                "type": "select",
                "required": false,
                "options": [
                    { "value": "website", "label": "Website" },
                    { "value": "article", "label": "Article" }
                ],
                "description": "Type of content for social media sharing"
            },
            {
                "name": "seo.twitterCard",
                "label": "Twitter Card Type",
                "type": "select",
                "required": false,
                "options": [
                    { "value": "summary_large_image", "label": "Large Image" },
                    { "value": "summary", "label": "Summary" }
                ],
                "description": "Type of Twitter card for sharing"
            },
            {
                "name": "seo.canonicalUrl",
                "label": "Canonical URL",
                "type": "text",
                "required": false,
                "placeholder": "https://yourdomain.com",
                "description": "Canonical URL for SEO"
            },
            {
                "name": "seo.robots",
                "label": "Robots Meta",
                "type": "text",
                "required": false,
                "placeholder": "index, follow",
                "description": "Robots meta tag content"
            },
            {
                "name": "contact.email",
                "label": "Contact Email",
                "type": "email",
                "required": true,
                "placeholder": "hello@kitchenfun.com",
                "description": "Primary contact email address"
            },
            {
                "name": "contact.phone",
                "label": "Contact Phone",
                "type": "text",
                "required": false,
                "placeholder": "+1 (555) 123-4567",
                "description": "Contact phone number"
            },
            {
                "name": "contact.address",
                "label": "Contact Address",
                "type": "textarea",
                "required": false,
                "placeholder": "123 Cooking Street, Food City, FC 12345",
                "description": "Physical address"
            },
            {
                "name": "features.enableComments",
                "label": "Enable Comments",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Allow users to comment on articles"
            },
            {
                "name": "features.enableNewsletter",
                "label": "Enable Newsletter",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Show newsletter signup forms"
            },
            {
                "name": "features.enableSocialSharing",
                "label": "Enable Social Sharing",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Show social sharing buttons"
            },
            {
                "name": "features.enableRelatedPosts",
                "label": "Enable Related Posts",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Show related posts at the bottom of articles"
            },
            {
                "name": "features.enableTableOfContents",
                "label": "Enable Table of Contents",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Show table of contents for long articles"
            },
            {
                "name": "features.showReadingTime",
                "label": "Show Reading Time",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Display estimated reading time for articles"
            },
            {
                "name": "features.showAuthorBio",
                "label": "Show Author Bio",
                "type": "boolean",
                "required": true,
                "defaultValue": true,
                "description": "Display author biography on articles"
            },
            {
                "name": "features.articlesPerPage",
                "label": "Articles Per Page",
                "type": "number",
                "required": true,
                "defaultValue": 12,
                "min": 1,
                "max": 50,
                "description": "Number of articles to show per page"
            },
            {
                "name": "features.featuredArticlesCount",
                "label": "Featured Articles Count",
                "type": "number",
                "required": true,
                "defaultValue": 3,
                "min": 1,
                "max": 10,
                "description": "Number of featured articles to display"
            },
            {
                "name": "analytics.googleAnalyticsId",
                "label": "Google Analytics ID",
                "type": "text",
                "required": false,
                "placeholder": "G-XXXXXXXXXX",
                "description": "Google Analytics 4 measurement ID"
            },
            {
                "name": "analytics.googleTagManagerId",
                "label": "Google Tag Manager ID",
                "type": "text",
                "required": false,
                "placeholder": "GTM-XXXXXXX",
                "description": "Google Tag Manager container ID"
            },
            {
                "name": "legal.privacyPolicyUrl",
                "label": "Privacy Policy URL",
                "type": "text",
                "required": true,
                "placeholder": "/privacy",
                "description": "URL to your privacy policy page"
            },
            {
                "name": "legal.termsOfServiceUrl",
                "label": "Terms of Service URL",
                "type": "text",
                "required": true,
                "placeholder": "/terms",
                "description": "URL to your terms of service page"
            },
            {
                "name": "legal.cookiePolicyUrl",
                "label": "Cookie Policy URL",
                "type": "text",
                "required": false,
                "placeholder": "/cookies",
                "description": "URL to your cookie policy page"
            },
            {
                "name": "homeSections.whatsNew.enabled",
                "label": "Enable What's New Section",
                "type": "boolean",
                "required": true,
                "defaultValue": false,
                "description": "Show or hide the What's New section on the home page"
            },
            {
                "name": "homeSections.whatsNew.title",
                "label": "What's New - Title",
                "type": "text",
                "required": false,
                "placeholder": "What's New",
                "description": "Title for the What's New section"
            },
            {
                "name": "homeSections.whatsNew.order",
                "label": "What's New - Display Order",
                "type": "number",
                "required": false,
                "defaultValue": 1,
                "min": 1,
                "max": 10,
                "description": "Order in which this section appears on the home page"
            },
            {
                "name": "homeSections.whatsNew.contentType",
                "label": "What's New - Content Type",
                "type": "select",
                "required": false,
                "defaultValue": "category",
                "options": [
                    { "value": "category", "label": "From Category" },
                    { "value": "manual", "label": "Manual Selection" }
                ],
                "description": "Choose how to populate this section"
            },
            {
                "name": "homeSections.whatsNew.categoryId",
                "label": "What's New - Category ID",
                "type": "text",
                "required": false,
                "placeholder": "category-slug",
                "description": "Category to pull articles from (when using category mode)"
            },
            {
                "name": "homeSections.whatsNew.articleCount",
                "label": "What's New - Article Count",
                "type": "number",
                "required": false,
                "defaultValue": 6,
                "min": 1,
                "max": 8,
                "description": "Number of articles to display (max 8)"
            },
            {
                "name": "homeSections.whatsNew.orderBy",
                "label": "What's New - Order By",
                "type": "select",
                "required": false,
                "defaultValue": "created_at",
                "options": [
                    { "value": "created_at", "label": "Creation Date" },
                    { "value": "name", "label": "Name" },
                    { "value": "views", "label": "Views" },
                    { "value": "updated_at", "label": "Last Updated" }
                ],
                "description": "How to sort the articles"
            },
            {
                "name": "homeSections.whatsNew.orderDirection",
                "label": "What's New - Sort Direction",
                "type": "select",
                "required": false,
                "defaultValue": "desc",
                "options": [
                    { "value": "desc", "label": "Descending (Newest First)" },
                    { "value": "asc", "label": "Ascending (Oldest First)" }
                ],
                "description": "Sort direction for articles"
            },
            {
                "name": "homeSections.whatsNew.manualArticles",
                "label": "What's New - Manual Articles",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "text"
                },
                "description": "Specific article IDs to display (when using manual mode)"
            },
            {
                "name": "homeSections.familyFavorites.enabled",
                "label": "Enable Family Favorites Section",
                "type": "boolean",
                "required": true,
                "defaultValue": false,
                "description": "Show or hide the Family Favorites section on the home page"
            },
            {
                "name": "homeSections.familyFavorites.title",
                "label": "Family Favorites - Title",
                "type": "text",
                "required": false,
                "placeholder": "Family Favorites",
                "description": "Title for the Family Favorites section"
            },
            {
                "name": "homeSections.familyFavorites.order",
                "label": "Family Favorites - Display Order",
                "type": "number",
                "required": false,
                "defaultValue": 2,
                "min": 1,
                "max": 10,
                "description": "Order in which this section appears on the home page"
            },
            {
                "name": "homeSections.familyFavorites.contentType",
                "label": "Family Favorites - Content Type",
                "type": "select",
                "required": false,
                "defaultValue": "category",
                "options": [
                    { "value": "category", "label": "From Category" },
                    { "value": "manual", "label": "Manual Selection" }
                ],
                "description": "Choose how to populate this section"
            },
            {
                "name": "homeSections.familyFavorites.categoryId",
                "label": "Family Favorites - Category ID",
                "type": "text",
                "required": false,
                "placeholder": "category-slug",
                "description": "Category to pull articles from (when using category mode)"
            },
            {
                "name": "homeSections.familyFavorites.articleCount",
                "label": "Family Favorites - Article Count",
                "type": "number",
                "required": false,
                "defaultValue": 8,
                "min": 1,
                "max": 8,
                "description": "Number of articles to display (max 8)"
            },
            {
                "name": "homeSections.familyFavorites.orderBy",
                "label": "Family Favorites - Order By",
                "type": "select",
                "required": false,
                "defaultValue": "views",
                "options": [
                    { "value": "created_at", "label": "Creation Date" },
                    { "value": "name", "label": "Name" },
                    { "value": "views", "label": "Views" },
                    { "value": "updated_at", "label": "Last Updated" }
                ],
                "description": "How to sort the articles"
            },
            {
                "name": "homeSections.familyFavorites.orderDirection",
                "label": "Family Favorites - Sort Direction",
                "type": "select",
                "required": false,
                "defaultValue": "desc",
                "options": [
                    { "value": "desc", "label": "Descending (Newest First)" },
                    { "value": "asc", "label": "Ascending (Oldest First)" }
                ],
                "description": "Sort direction for articles"
            },
            {
                "name": "homeSections.familyFavorites.manualArticles",
                "label": "Family Favorites - Manual Articles",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "text"
                },
                "description": "Specific article IDs to display (when using manual mode)"
            },
            {
                "name": "homeSections.readersLove.enabled",
                "label": "Enable Readers Love Section",
                "type": "boolean",
                "required": true,
                "defaultValue": false,
                "description": "Show or hide the Readers Love These Recipes section on the home page"
            },
            {
                "name": "homeSections.readersLove.title",
                "label": "Readers Love - Title",
                "type": "text",
                "required": false,
                "placeholder": "Readers Love These Recipes!",
                "description": "Title for the Readers Love section"
            },
            {
                "name": "homeSections.readersLove.order",
                "label": "Readers Love - Display Order",
                "type": "number",
                "required": false,
                "defaultValue": 3,
                "min": 1,
                "max": 10,
                "description": "Order in which this section appears on the home page"
            },
            {
                "name": "homeSections.readersLove.contentType",
                "label": "Readers Love - Content Type",
                "type": "select",
                "required": false,
                "defaultValue": "category",
                "options": [
                    { "value": "category", "label": "From Category" },
                    { "value": "manual", "label": "Manual Selection" }
                ],
                "description": "Choose how to populate this section"
            },
            {
                "name": "homeSections.readersLove.categoryId",
                "label": "Readers Love - Category ID",
                "type": "text",
                "required": false,
                "placeholder": "category-slug",
                "description": "Category to pull articles from (when using category mode)"
            },
            {
                "name": "homeSections.readersLove.articleCount",
                "label": "Readers Love - Article Count",
                "type": "number",
                "required": false,
                "defaultValue": 6,
                "min": 1,
                "max": 8,
                "description": "Number of articles to display (max 8)"
            },
            {
                "name": "homeSections.readersLove.orderBy",
                "label": "Readers Love - Order By",
                "type": "select",
                "required": false,
                "defaultValue": "views",
                "options": [
                    { "value": "created_at", "label": "Creation Date" },
                    { "value": "name", "label": "Name" },
                    { "value": "views", "label": "Views" },
                    { "value": "updated_at", "label": "Last Updated" }
                ],
                "description": "How to sort the articles"
            },
            {
                "name": "homeSections.readersLove.orderDirection",
                "label": "Readers Love - Sort Direction",
                "type": "select",
                "required": false,
                "defaultValue": "desc",
                "options": [
                    { "value": "desc", "label": "Descending (Newest First)" },
                    { "value": "asc", "label": "Ascending (Oldest First)" }
                ],
                "description": "Sort direction for articles"
            },
            {
                "name": "homeSections.readersLove.manualArticles",
                "label": "Readers Love - Manual Articles",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "text"
                },
                "description": "Specific article IDs to display (when using manual mode)"
            },
            {
                "name": "homeSections.mostPopular.enabled",
                "label": "Enable Most Popular Section",
                "type": "boolean",
                "required": true,
                "defaultValue": false,
                "description": "Show or hide the Most Popular Recipes section on the home page"
            },
            {
                "name": "homeSections.mostPopular.title",
                "label": "Most Popular - Title",
                "type": "text",
                "required": false,
                "placeholder": "Our Most Popular Recipes",
                "description": "Title for the Most Popular section"
            },
            {
                "name": "homeSections.mostPopular.order",
                "label": "Most Popular - Display Order",
                "type": "number",
                "required": false,
                "defaultValue": 4,
                "min": 1,
                "max": 10,
                "description": "Order in which this section appears on the home page"
            },
            {
                "name": "homeSections.mostPopular.contentType",
                "label": "Most Popular - Content Type",
                "type": "select",
                "required": false,
                "defaultValue": "category",
                "options": [
                    { "value": "category", "label": "From Category" },
                    { "value": "manual", "label": "Manual Selection" }
                ],
                "description": "Choose how to populate this section"
            },
            {
                "name": "homeSections.mostPopular.categoryId",
                "label": "Most Popular - Category ID",
                "type": "text",
                "required": false,
                "placeholder": "category-slug",
                "description": "Category to pull articles from (when using category mode)"
            },
            {
                "name": "homeSections.mostPopular.articleCount",
                "label": "Most Popular - Article Count",
                "type": "number",
                "required": false,
                "defaultValue": 8,
                "min": 1,
                "max": 8,
                "description": "Number of articles to display (max 8)"
            },
            {
                "name": "homeSections.mostPopular.orderBy",
                "label": "Most Popular - Order By",
                "type": "select",
                "required": false,
                "defaultValue": "views",
                "options": [
                    { "value": "created_at", "label": "Creation Date" },
                    { "value": "name", "label": "Name" },
                    { "value": "views", "label": "Views" },
                    { "value": "updated_at", "label": "Last Updated" }
                ],
                "description": "How to sort the articles"
            },
            {
                "name": "homeSections.mostPopular.orderDirection",
                "label": "Most Popular - Sort Direction",
                "type": "select",
                "required": false,
                "defaultValue": "desc",
                "options": [
                    { "value": "desc", "label": "Descending (Newest First)" },
                    { "value": "asc", "label": "Ascending (Oldest First)" }
                ],
                "description": "Sort direction for articles"
            },
            {
                "name": "homeSections.mostPopular.manualArticles",
                "label": "Most Popular - Manual Articles",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "text"
                },
                "description": "Specific article IDs to display (when using manual mode)"
            },
            {
                "name": "homeSections.whatsForDinner.enabled",
                "label": "Enable What's For Dinner Section",
                "type": "boolean",
                "required": true,
                "defaultValue": false,
                "description": "Show or hide the What's For Dinner section on the home page"
            },
            {
                "name": "homeSections.whatsForDinner.title",
                "label": "What's For Dinner - Title",
                "type": "text",
                "required": false,
                "placeholder": "What's For Dinner?",
                "description": "Title for the What's For Dinner section"
            },
            {
                "name": "homeSections.whatsForDinner.order",
                "label": "What's For Dinner - Display Order",
                "type": "number",
                "required": false,
                "defaultValue": 5,
                "min": 1,
                "max": 10,
                "description": "Order in which this section appears on the home page"
            },
            {
                "name": "homeSections.whatsForDinner.contentType",
                "label": "What's For Dinner - Content Type",
                "type": "select",
                "required": false,
                "defaultValue": "category",
                "options": [
                    { "value": "category", "label": "From Category" },
                    { "value": "manual", "label": "Manual Selection" }
                ],
                "description": "Choose how to populate this section"
            },
            {
                "name": "homeSections.whatsForDinner.categoryId",
                "label": "What's For Dinner - Category ID",
                "type": "text",
                "required": false,
                "placeholder": "category-slug",
                "description": "Category to pull articles from (when using category mode)"
            },
            {
                "name": "homeSections.whatsForDinner.articleCount",
                "label": "What's For Dinner - Article Count",
                "type": "number",
                "required": false,
                "defaultValue": 6,
                "min": 1,
                "max": 8,
                "description": "Number of articles to display (max 8)"
            },
            {
                "name": "homeSections.whatsForDinner.orderBy",
                "label": "What's For Dinner - Order By",
                "type": "select",
                "required": false,
                "defaultValue": "created_at",
                "options": [
                    { "value": "created_at", "label": "Creation Date" },
                    { "value": "name", "label": "Name" },
                    { "value": "views", "label": "Views" },
                    { "value": "updated_at", "label": "Last Updated" }
                ],
                "description": "How to sort the articles"
            },
            {
                "name": "homeSections.whatsForDinner.orderDirection",
                "label": "What's For Dinner - Sort Direction",
                "type": "select",
                "required": false,
                "defaultValue": "desc",
                "options": [
                    { "value": "desc", "label": "Descending (Newest First)" },
                    { "value": "asc", "label": "Ascending (Oldest First)" }
                ],
                "description": "Sort direction for articles"
            },
            {
                "name": "homeSections.whatsForDinner.manualArticles",
                "label": "What's For Dinner - Manual Articles",
                "type": "array",
                "required": false,
                "arrayConfig": {
                    "itemType": "text"
                },
                "description": "Specific article IDs to display (when using manual mode)"
            },
            {
                "name": "extra",
                "label": "Extra Configuration",
                "type": "json",
                "required": false,
                "placeholder": "{\n  \"home\": {\n    \"customSection\": {\n      \"title\": \"Custom Title\",\n      \"content\": \"Custom content here\"\n    }\n  }\n}",
                "description": "Additional template-specific configuration in JSON format. This allows you to add custom features and sections specific to your template."
            }
        ],
        "sections": [
            {
                "title": "General",
                "description": "Basic website information and branding",
                "fields": [
                    "general.name",
                    "general.title",
                    "general.description",
                    "general.favicon",
                    "general.logo.title",
                    "general.logo.subtitle",
                    "general.logo.imageUrl"
                ]
            },
            {
                "title": "Theme",
                "description": "Website colors and visual styling",
                "fields": [
                    "theme.primary",
                    "theme.secondary",
                    "theme.accent",
                    "theme.background",
                    "theme.surface",
                    "theme.text.primary",
                    "theme.text.secondary",
                    "theme.text.muted",
                    "theme.border",
                    "theme.success",
                    "theme.warning",
                    "theme.error"
                ]
            },
            {
                "title": "Navigation",
                "description": "Header and footer navigation menus",
                "fields": [
                    "navigation.headerNavigation",
                    "navigation.footerNavigation"
                ]
            },
            {
                "title": "Social Media",
                "description": "Your social media profiles and links",
                "fields": [
                    "socialMedia.platforms"
                ]
            },
            {
                "title": "SEO",
                "description": "Search engine optimization settings",
                "fields": [
                    "seo.title",
                    "seo.description",
                    "seo.keywords",
                    "seo.ogImage",
                    "seo.ogType",
                    "seo.twitterCard",
                    "seo.canonicalUrl",
                    "seo.robots"
                ]
            },
            {
                "title": "Contact",
                "description": "Contact information for your website",
                "fields": [
                    "contact.email",
                    "contact.phone",
                    "contact.address"
                ]
            },
            {
                "title": "Features",
                "description": "Website functionality and display options",
                "fields": [
                    "features.enableComments",
                    "features.enableNewsletter",
                    "features.enableSocialSharing",
                    "features.enableRelatedPosts",
                    "features.enableTableOfContents",
                    "features.showReadingTime",
                    "features.showAuthorBio",
                    "features.articlesPerPage",
                    "features.featuredArticlesCount"
                ]
            },
            {
                "title": "Analytics",
                "description": "Analytics and tracking configuration",
                "fields": [
                    "analytics.googleAnalyticsId",
                    "analytics.googleTagManagerId"
                ]
            },
            {
                "title": "Legal",
                "description": "Legal pages and compliance settings",
                "fields": [
                    "legal.privacyPolicyUrl",
                    "legal.termsOfServiceUrl",
                    "legal.cookiePolicyUrl"
                ]
            },
            {
                "title": "Home Sections",
                "description": "Configure content sections on the home page",
                "fields": [
                    "homeSections.whatsNew.enabled",
                    "homeSections.whatsNew.title",
                    "homeSections.whatsNew.order",
                    "homeSections.whatsNew.contentType",
                    "homeSections.whatsNew.categoryId",
                    "homeSections.whatsNew.articleCount",
                    "homeSections.whatsNew.orderBy",
                    "homeSections.whatsNew.orderDirection",
                    "homeSections.whatsNew.manualArticles",
                    "homeSections.familyFavorites.enabled",
                    "homeSections.familyFavorites.title",
                    "homeSections.familyFavorites.order",
                    "homeSections.familyFavorites.contentType",
                    "homeSections.familyFavorites.categoryId",
                    "homeSections.familyFavorites.articleCount",
                    "homeSections.familyFavorites.orderBy",
                    "homeSections.familyFavorites.orderDirection",
                    "homeSections.familyFavorites.manualArticles",
                    "homeSections.readersLove.enabled",
                    "homeSections.readersLove.title",
                    "homeSections.readersLove.order",
                    "homeSections.readersLove.contentType",
                    "homeSections.readersLove.categoryId",
                    "homeSections.readersLove.articleCount",
                    "homeSections.readersLove.orderBy",
                    "homeSections.readersLove.orderDirection",
                    "homeSections.readersLove.manualArticles",
                    "homeSections.mostPopular.enabled",
                    "homeSections.mostPopular.title",
                    "homeSections.mostPopular.order",
                    "homeSections.mostPopular.contentType",
                    "homeSections.mostPopular.categoryId",
                    "homeSections.mostPopular.articleCount",
                    "homeSections.mostPopular.orderBy",
                    "homeSections.mostPopular.orderDirection",
                    "homeSections.mostPopular.manualArticles",
                    "homeSections.whatsForDinner.enabled",
                    "homeSections.whatsForDinner.title",
                    "homeSections.whatsForDinner.order",
                    "homeSections.whatsForDinner.contentType",
                    "homeSections.whatsForDinner.categoryId",
                    "homeSections.whatsForDinner.articleCount",
                    "homeSections.whatsForDinner.orderBy",
                    "homeSections.whatsForDinner.orderDirection",
                    "homeSections.whatsForDinner.manualArticles"
                ]
            },
            {
                "title": "Extra",
                "description": "Advanced JSON configuration for template-specific features",
                "fields": [
                    "extra"
                ]
            }
        ]
    }
}