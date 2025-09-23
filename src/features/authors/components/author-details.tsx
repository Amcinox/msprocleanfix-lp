'use client'

import { useAuthorBySlug } from '@/features/authors/hooks/useAuthorBySlug'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { PATHS } from '@/constants/paths'
import { generateStructuredData } from '@/lib/seo'

interface AuthorDetailsProps {
    slug: string
}

export default function AuthorDetails({ slug }: AuthorDetailsProps) {
    const { data: author, isLoading, error } = useAuthorBySlug(slug)

    if (isLoading) return <div>Loading author...</div>
    if (error) return <div>Error loading author</div>
    if (!author) return <div>Author not found</div>

    // Parse social media links
    let socialLinks = {}
    try {
        socialLinks = author.social ? JSON.parse(author.social) : {}
    } catch (e) {
        socialLinks = {}
    }

    // Generate JSON-LD structured data
    const authorStructuredData = generateStructuredData('Person', {
        author,
        slug,
        socialLinks
    })

    return (
        <>
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(authorStructuredData)
                }}
            />

            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground">
                <Link href={PATHS.AUTHORS.LIST} className="hover:underline">Authors</Link>
                <span className="mx-2">/</span>
                <span>{author.name}</span>
            </nav>

            {/* Author Header */}
            <div className="flex flex-col md:flex-row gap-8 mb-8">
                {author.avatar && (
                    <div className="relative h-32 w-32 flex-shrink-0">
                        <Image
                            src={author.avatar}
                            alt={author.name}
                            fill
                            className="rounded-full object-cover"
                        />
                    </div>
                )}

                <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                        <h1 className="text-4xl font-bold">{author.name}</h1>
                        <Badge variant="secondary">
                            {author.articlesCount || 0} articles
                        </Badge>
                    </div>

                    {author.bio && (
                        <p className="text-lg text-muted-foreground mb-4">
                            {author.bio}
                        </p>
                    )}

                    {/* Social Links */}
                    {Object.keys(socialLinks).length > 0 && (
                        <div className="flex gap-4">
                            {(socialLinks as any).website && (
                                <Link
                                    href={(socialLinks as any).website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    Website
                                </Link>
                            )}
                            {(socialLinks as any).twitter && (
                                <Link
                                    href={`https://twitter.com/${(socialLinks as any).twitter}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    Twitter
                                </Link>
                            )}
                            {(socialLinks as any).linkedin && (
                                <Link
                                    href={(socialLinks as any).linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    LinkedIn
                                </Link>
                            )}
                            {(socialLinks as any).github && (
                                <Link
                                    href={`https://github.com/${(socialLinks as any).github}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                >
                                    GitHub
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* View Articles Link */}
            <div className="mt-8 text-center">
                <Link
                    href={`${PATHS.ARTICLES.LIST}?author=${slug}`}
                    className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                    View All Articles by {author.name}
                </Link>
            </div>
        </>
    )
}