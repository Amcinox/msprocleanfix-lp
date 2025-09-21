'use client'

import { useQuery } from '@tanstack/react-query'
import {
    getCategories,
    getCategoryBySlug
} from '../actions'
import type {
    GetCategoriesClient
} from '../schemas'

// Query Keys
export const categoryKeys = {
    all: ['categories'] as const,
    lists: () => [...categoryKeys.all, 'list'] as const,
    list: (filters: GetCategoriesClient) => [...categoryKeys.lists(), filters] as const,
    details: () => [...categoryKeys.all, 'detail'] as const,
    detail: (slug: string) => [...categoryKeys.details(), slug] as const,
}// Hooks
export function useCategories(params: GetCategoriesClient) {
    return useQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => getCategories(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useCategoryBySlug(slug: string) {
    return useQuery({
        queryKey: categoryKeys.detail(slug),
        queryFn: () => getCategoryBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}