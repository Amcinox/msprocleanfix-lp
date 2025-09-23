'use client'

import { useQuery } from '@tanstack/react-query'
import { getCategoryBySlug } from '../actions'
import { categoryKeys } from '../constants/query-keys'

export function useCategoryBySlug(slug: unknown) {
    return useQuery({
        queryKey: categoryKeys.detail(slug as string),
        queryFn: () => getCategoryBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}