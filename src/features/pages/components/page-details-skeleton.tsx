import { Skeleton } from '@/components/ui/skeleton'

export default function PageDetailsSkeleton() {
    return (
        <article className="max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-8">
                <Skeleton className="h-12 w-full mb-4" />
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-6 w-3/4" />
            </header>

            {/* Content */}
            <div className="mb-12">
                {Array.from({ length: 10 }).map((_, i) => (
                    <Skeleton key={i} className="h-4 w-full mb-3" />
                ))}
                <Skeleton className="h-4 w-2/3" />
            </div>

            {/* Metadata */}
            <div className="border-t pt-8 mt-12">
                <Skeleton className="h-4 w-48" />
            </div>
        </article>
    )
}