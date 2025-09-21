import type { WebsiteConfig } from '@/features/website/schemas'

export const mockWebsiteConfig: WebsiteConfig = {
    seo: {
        title: "Modern Blog & CMS - Built with Next.js",
        description: "A modern blog and content management system built with Next.js, featuring articles, categories, authors, and powerful SEO capabilities.",
        keywords: [
            "blog",
            "cms",
            "next.js",
            "react",
            "typescript",
            "content management",
            "articles",
            "seo",
            "modern design"
        ],
        ogType: "website",
        ogImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop&crop=center",
        twitterCard: "summary_large_image"
    },
    general: {
        name: "Modern Blog",
        title: "Modern Blog & CMS",
        description: "Discover insights, tutorials, and stories from our community of writers and developers.",
        favicon: "/favicon.ico",
        logo: {
            title: "ModernBlog",
            subtitle: "Insights & Stories",
            imageUrl: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=64&h=64&fit=crop&crop=center"
        }
    },
    theme: {
        primary: "#2563eb",
        secondary: "#64748b",
        accent: "#0ea5e9",
        background: "#ffffff",
        surface: "#f8fafc",
        text: {
            primary: "#0f172a",
            secondary: "#475569",
            muted: "#94a3b8"
        },
        border: "#e2e8f0",
        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444"
    },
    navigation: {
        headerNavigation: [
            {
                label: "Home",
                url: "/",
                type: "internal",
                target: "_self",
                order: 1
            },
            {
                label: "Articles",
                url: "/articles",
                type: "internal",
                target: "_self",
                order: 2
            },
            {
                label: "Categories",
                url: "/categories",
                type: "internal",
                target: "_self",
                order: 3
            },
            {
                label: "Authors",
                url: "/authors",
                type: "internal",
                target: "_self",
                order: 4
            },
            {
                label: "About",
                url: "/about",
                type: "internal",
                target: "_self",
                order: 5
            },
            {
                label: "Contact",
                url: "/contact",
                type: "internal",
                target: "_self",
                order: 6
            }
        ],
        footerNavigation: [
            {
                label: "Privacy Policy",
                url: "/privacy",
                type: "internal",
                target: "_self",
                order: 1
            },
            {
                label: "Terms of Service",
                url: "/terms",
                type: "internal",
                target: "_self",
                order: 2
            },
            {
                label: "Support",
                url: "/support",
                type: "internal",
                target: "_self",
                order: 3
            },
            {
                label: "Documentation",
                url: "/docs",
                type: "internal",
                target: "_self",
                order: 4
            }
        ]
    },
    social: {
        platforms: [
            {
                platform: "Twitter",
                url: "https://twitter.com/modernblog",
                icon: "twitter"
            },
            {
                platform: "GitHub",
                url: "https://github.com/modernblog",
                icon: "github"
            },
            {
                platform: "LinkedIn",
                url: "https://linkedin.com/company/modernblog",
                icon: "linkedin"
            },
            {
                platform: "Instagram",
                url: "https://instagram.com/modernblog",
                icon: "instagram"
            }
        ]
    }
}