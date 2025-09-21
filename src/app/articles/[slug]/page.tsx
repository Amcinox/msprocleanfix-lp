'use client'

import { useArticleBySlug, useRelatedArticles } from '@/features/articles/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { use } from 'react'

interface ArticlePageProps {
    params: Promise<{
        slug: string
    }>
}

export default function ArticlePage({ params }: ArticlePageProps) {
    const { slug } = use(params)
    const { data: article, isLoading, error } = useArticleBySlug(slug)

    const { data: relatedArticles } = useRelatedArticles(
        article?.id || '',
        article?.categoryId || null,
        3
    )

    if (isLoading) return <div>Loading article...</div>
    if (error) return <div>Error loading article</div>
    if (!article) return notFound()

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground">
                <Link href="/articles" className="hover:underline">Articles</Link>
                {article.category && (
                    <>
                        <span className="mx-2">/</span>
                        <Link href={`/categories/${article.category.slug}`} className="hover:underline">
                            {article.category.name}
                        </Link>
                    </>
                )}
                <span className="mx-2">/</span>
                <span>{article.title}</span>
            </nav>

            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-4xl font-bold mb-4">{article.title}</h1>

                    <div className="flex items-center gap-4 mb-6 text-muted-foreground">
                        {article.author && (
                            <div className="flex items-center gap-2">
                                {article.author.avatar && (
                                    <Image
                                        src={article.author.avatar}
                                        alt={article.author.name}
                                        width={32}
                                        height={32}
                                        className="rounded-full"
                                    />
                                )}
                                <Link href={`/authors/${article.author.slug}`} className="hover:underline">
                                    {article.author.name}
                                </Link>
                            </div>
                        )}

                        {article.publishedAt && (
                            <span>{new Date(article.publishedAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}</span>
                        )}

                        {article.readingTime && (
                            <span>{article.readingTime} min read</span>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mb-6">
                        {article.category && (
                            <Badge
                                variant="secondary"
                                style={{ backgroundColor: article.category.color || undefined }}
                            >
                                <Link href={`/categories/${article.category.slug}`}>
                                    {article.category.name}
                                </Link>
                            </Badge>
                        )}

                        {article.parsedTags.map((tag) => (
                            <Badge key={tag} variant="outline">
                                {tag}
                            </Badge>
                        ))}
                    </div>

                    {article.excerpt && (
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            {article.excerpt}
                        </p>
                    )}
                </header>

                {/* Cover Image */}
                {article.coverImage && (
                    <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
                        <Image
                            src={article.coverImage}
                            alt={article.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none mb-12">
                    {article.content ? (
                        <div dangerouslySetInnerHTML={{ __html: article.content }} />
                    ) : (
                        <p>No content available.</p>
                    )}
                </div>

                {/* Author Bio */}
                {article.author && (
                    <div className="border-t pt-8 mb-12">
                        <div className="flex items-start gap-4">
                            {article.author.avatar && (
                                <Image
                                    src={article.author.avatar}
                                    alt={article.author.name}
                                    width={64}
                                    height={64}
                                    className="rounded-full"
                                />
                            )}
                            <div>
                                <h3 className="text-xl font-semibold mb-2">
                                    <Link href={`/authors/${article.author.slug}`} className="hover:underline">
                                        {article.author.name}
                                    </Link>
                                </h3>
                                {article.author.bio && (
                                    <p className="text-muted-foreground">{article.author.bio}</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Related Articles */}
                {relatedArticles && relatedArticles.length > 0 && (
                    <div className="border-t pt-8">
                        <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedArticles.map((relatedArticle) => (
                                <Card key={relatedArticle.id} className="overflow-hidden">
                                    {relatedArticle.coverImage && (
                                        <div className="relative h-32 w-full">
                                            <Image
                                                src={relatedArticle.coverImage}
                                                alt={relatedArticle.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm line-clamp-2">
                                            <Link href={`/articles/${relatedArticle.slug}`} className="hover:underline">
                                                {relatedArticle.title}
                                            </Link>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="pt-0">
                                        {relatedArticle.excerpt && (
                                            <p className="text-xs text-muted-foreground line-clamp-2">
                                                {relatedArticle.excerpt}
                                            </p>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </div>
    )
}