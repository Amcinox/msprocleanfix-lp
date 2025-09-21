'use client'

import { useQuery } from '@tanstack/react-query'
import { getWebsiteConfig } from '../actions'

// Query Keys
export const websiteKeys = {
    all: ['website'] as const,
    config: () => [...websiteKeys.all, 'config'] as const,
}

// Hooks
export function useWebsiteConfig() {
    return useQuery({
        queryKey: websiteKeys.config(),
        queryFn: () => getWebsiteConfig(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}