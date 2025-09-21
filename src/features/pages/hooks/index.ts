'use client'

import { useQuery } from '@tanstack/react-query'
import {
    getPages,
    getPageBySlug
} from '../actions'
import type {
    GetPagesClient
} from '../schemas'

// Query Keys
export const pageKeys = {
    all: ['pages'] as const,
    lists: () => [...pageKeys.all, 'list'] as const,
    list: (filters: GetPagesClient) => [...pageKeys.lists(), filters] as const,
    details: () => [...pageKeys.all, 'detail'] as const,
    detail: (slug: string) => [...pageKeys.details(), slug] as const,
}// Hooks
export function usePages(params: GetPagesClient) {
    return useQuery({
        queryKey: pageKeys.list(params),
        queryFn: () => getPages(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function usePageBySlug(slug: string) {
    return useQuery({
        queryKey: pageKeys.detail(slug),
        queryFn: () => getPageBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}