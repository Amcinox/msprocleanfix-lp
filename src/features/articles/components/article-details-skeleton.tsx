import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export default function ArticleDetailsSkeleton() {
    return (
        <>
            {/* Breadcrumb */}
            <div className="mb-8">
                <Skeleton className="h-4 w-64" />
            </div>

            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    <Skeleton className="h-12 w-full mb-4" />

                    <div className="flex items-center gap-4 mb-6">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-20" />
                    </div>

                    <div className="flex gap-2 mb-6">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-18" />
                    </div>

                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-6 w-3/4" />
                </header>

                {/* Cover Image */}
                <Skeleton className="h-96 w-full mb-8 rounded-lg" />

                {/* Content */}
                <div className="mb-12">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Skeleton key={i} className="h-4 w-full mb-3" />
                    ))}
                    <Skeleton className="h-4 w-2/3" />
                </div>

                {/* Author Bio */}
                <div className="border-t pt-8 mb-12">
                    <div className="flex items-start gap-4">
                        <Skeleton className="h-16 w-16 rounded-full" />
                        <div className="flex-1">
                            <Skeleton className="h-6 w-32 mb-2" />
                            <Skeleton className="h-4 w-full mb-1" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                    </div>
                </div>

                {/* Related Articles */}
                <div className="border-t pt-8">
                    <Skeleton className="h-8 w-48 mb-6" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Card key={i} className="overflow-hidden">
                                <Skeleton className="h-32 w-full" />
                                <CardHeader>
                                    <Skeleton className="h-5 w-full mb-1" />
                                    <Skeleton className="h-5 w-3/4" />
                                </CardHeader>
                                <CardContent>
                                    <Skeleton className="h-4 w-full mb-1" />
                                    <Skeleton className="h-4 w-2/3" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </article>
        </>
    )
}