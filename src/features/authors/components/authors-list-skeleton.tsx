import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export default function AuthorsListSkeleton() {
    return (
        <>
            <Skeleton className="h-10 w-48 mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 12 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                        <CardHeader className="text-center">
                            <Skeleton className="h-24 w-24 rounded-full mx-auto mb-4" />
                            <Skeleton className="h-6 w-32 mx-auto mb-2" />
                            <Skeleton className="h-5 w-20 mx-auto" />
                        </CardHeader>
                        <CardContent className="text-center">
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4 mx-auto mb-4" />
                            <Skeleton className="h-4 w-24 mx-auto" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    )
}