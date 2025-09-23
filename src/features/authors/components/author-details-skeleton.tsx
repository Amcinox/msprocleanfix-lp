import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export default function AuthorDetailsSkeleton() {
    return (
        <>
            {/* Breadcrumb */}
            <div className="mb-8">
                <Skeleton className="h-4 w-40" />
            </div>

            {/* Author Header */}
            <div className="flex flex-col md:flex-row gap-8 mb-8">
                <Skeleton className="h-32 w-32 rounded-full flex-shrink-0" />

                <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                        <Skeleton className="h-10 w-48" />
                        <Skeleton className="h-6 w-20" />
                    </div>
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-6 w-3/4 mb-4" />

                    <div className="flex gap-4">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-16" />
                    </div>
                </div>
            </div>

            {/* Articles Section */}
            <div className="mb-8">
                <Skeleton className="h-8 w-64 mb-6" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Card key={i} className="overflow-hidden">
                            <Skeleton className="h-48 w-full" />
                            <CardHeader>
                                <Skeleton className="h-6 w-full mb-2" />
                                <Skeleton className="h-4 w-32" />
                            </CardHeader>
                            <CardContent>
                                <Skeleton className="h-4 w-full mb-2" />
                                <Skeleton className="h-4 w-3/4 mb-4" />
                                <div className="flex gap-2">
                                    <Skeleton className="h-5 w-16" />
                                    <Skeleton className="h-5 w-12" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    )
}