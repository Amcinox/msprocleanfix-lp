'use client'

import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

interface HydrationProviderProps {
    children: React.ReactNode
    queryKey: any[]
    data: any
}

export function HydrationProvider({ children, queryKey, data }: HydrationProviderProps) {
    const queryClient = useQueryClient()

    useEffect(() => {
        if (data) {
            queryClient.setQueryData(queryKey, data)
        }
    }, [queryClient, queryKey, data])

    return <>{children}</>
}