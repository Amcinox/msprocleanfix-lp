'use client'

import { useQuery } from '@tanstack/react-query'
import {
    getCategories,
    getCategoryBySlug
} from '../actions'

// Query Keys
export const categoryKeys = {
    all: ['categories'] as const,
    lists: () => [...categoryKeys.all, 'list'] as const,
    list: (filters: unknown) => [...categoryKeys.lists(), filters] as const,
    details: () => [...categoryKeys.all, 'detail'] as const,
    detail: (slug: string) => [...categoryKeys.details(), slug] as const,
}

// Hooks
export function useCategories(params: unknown) {
    return useQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => getCategories(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useCategoryBySlug(slug: unknown) {
    return useQuery({
        queryKey: categoryKeys.detail(slug as string),
        queryFn: () => getCategoryBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}