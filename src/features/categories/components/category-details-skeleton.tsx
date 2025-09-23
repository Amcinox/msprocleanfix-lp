import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export default function CategoryDetailsSkeleton() {
    return (
        <>
            {/* Breadcrumb */}
            <div className="mb-8">
                <Skeleton className="h-4 w-40" />
            </div>

            {/* Category Header */}
            <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-6 w-full max-w-3xl mb-2" />
                <Skeleton className="h-6 w-2/3 max-w-2xl" />
            </div>

            {/* Category Image */}
            <Skeleton className="h-64 w-full mb-8 rounded-lg" />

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
                                    <Skeleton className="h-5 w-12" />
                                    <Skeleton className="h-5 w-16" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    )
}