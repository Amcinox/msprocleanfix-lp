'use client'

import { useArticleBySlug, useRelatedArticles } from '@/features/articles/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'

interface ArticleDetailsProps {
    slug: string
    initialArticleData?: any
    initialRelatedData?: any
}

export default function ArticleDetails({
    slug,
    initialArticleData,
    initialRelatedData
}: ArticleDetailsProps) {
    const { data: article, isLoading, error } = useArticleBySlug(slug)

    const { data: relatedArticles } = useRelatedArticles(
        article?.id || initialArticleData?.id || '',
        article?.categoryId || initialArticleData?.categoryId || null,
        3
    )

    // Use server data if available, otherwise use query data
    const articleData = article || initialArticleData
    const relatedData = relatedArticles || initialRelatedData

    if (isLoading && !initialArticleData) return <div>Loading article...</div>
    if (error) return <div>Error loading article</div>
    if (!articleData) return notFound()

    return (
        <>
            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground">
                <Link href="/articles" className="hover:underline">Articles</Link>
                {articleData.category && (
                    <>
                        <span className="mx-2">/</span>
                        <Link href={`/categories/${articleData.category.slug}`} className="hover:underline">
                            {articleData.category.name}
                        </Link>
                    </>
                )}
                <span className="mx-2">/</span>
                <span>{articleData.title}</span>
            </nav>

            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-4xl font-bold mb-4">{articleData.title}</h1>

                    <div className="flex items-center gap-4 mb-6 text-muted-foreground">
                        {articleData.author && (
                            <div className="flex items-center gap-2">
                                {articleData.author.avatar && (
                                    <Image
                                        src={articleData.author.avatar}
                                        alt={articleData.author.name}
                                        width={32}
                                        height={32}
                                        className="rounded-full"
                                    />
                                )}
                                <Link href={`/authors/${articleData.author.slug}`} className="hover:underline">
                                    {articleData.author.name}
                                </Link>
                            </div>
                        )}

                        {articleData.publishedAt && (
                            <span>{new Date(articleData.publishedAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}</span>
                        )}

                        {articleData.readingTime && (
                            <span>{articleData.readingTime} min read</span>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mb-6">
                        {articleData.category && (
                            <Badge
                                variant="secondary"
                                style={{ backgroundColor: articleData.category.color || undefined }}
                            >
                                <Link href={`/categories/${articleData.category.slug}`}>
                                    {articleData.category.name}
                                </Link>
                            </Badge>
                        )}

                        {articleData.parsedTags?.map((tag: string) => (
                            <Badge key={tag} variant="outline">
                                {tag}
                            </Badge>
                        ))}
                    </div>

                    {articleData.excerpt && (
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            {articleData.excerpt}
                        </p>
                    )}
                </header>

                {/* Cover Image */}
                {articleData.coverImage && (
                    <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
                        <Image
                            src={articleData.coverImage}
                            alt={articleData.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none mb-12">
                    {articleData.content ? (
                        <div dangerouslySetInnerHTML={{ __html: articleData.content }} />
                    ) : (
                        <p>No content available.</p>
                    )}
                </div>

                {/* Author Bio */}
                {articleData.author && (
                    <div className="border-t pt-8 mb-12">
                        <div className="flex items-start gap-4">
                            {articleData.author.avatar && (
                                <Image
                                    src={articleData.author.avatar}
                                    alt={articleData.author.name}
                                    width={64}
                                    height={64}
                                    className="rounded-full"
                                />
                            )}
                            <div>
                                <h3 className="text-xl font-semibold mb-2">
                                    <Link href={`/authors/${articleData.author.slug}`} className="hover:underline">
                                        {articleData.author.name}
                                    </Link>
                                </h3>
                                {articleData.author.bio && (
                                    <p className="text-muted-foreground">{articleData.author.bio}</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Related Articles */}
                {relatedData && relatedData.length > 0 && (
                    <div className="border-t pt-8">
                        <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedData.map((relatedArticle: any) => (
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
                                    <CardHeader>
                                        <CardTitle className="line-clamp-2 text-base">
                                            <Link href={`/articles/${relatedArticle.slug}`} className="hover:underline">
                                                {relatedArticle.title}
                                            </Link>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {relatedArticle.excerpt && (
                                            <p className="text-sm text-muted-foreground line-clamp-2">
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
        </>
    )
}