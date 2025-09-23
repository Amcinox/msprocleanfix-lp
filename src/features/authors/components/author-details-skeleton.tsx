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

            {/* View Articles Button */}
            <div className="mt-8 text-center">
                <Skeleton className="h-12 w-64 mx-auto rounded-lg" />
            </div>
        </>
    )
}