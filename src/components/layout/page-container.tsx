import { cn } from '@/lib/utils'

interface PageContainerProps {
    children: React.ReactNode
    className?: string
}

export default function PageContainer({ children, className }: PageContainerProps) {
    return (
        <div className={cn(
            "pt-20 min-h-screen", // pt-20 accounts for the fixed navbar height
            className
        )}>
            <div className="container mx-auto px-4 py-8">
                {children}
            </div>
        </div>
    )
}