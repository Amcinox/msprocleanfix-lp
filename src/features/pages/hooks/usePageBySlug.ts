'use client'

import { useQuery } from '@tanstack/react-query'
import { getPageBySlug } from '../actions'
import { pageKeys } from '../constants/query-keys'

export function usePageBySlug(slug: string) {
    return useQuery({
        queryKey: pageKeys.detail(slug),
        queryFn: () => getPageBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}