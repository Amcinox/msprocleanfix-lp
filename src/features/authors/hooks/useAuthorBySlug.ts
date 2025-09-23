'use client'

import { useQuery } from '@tanstack/react-query'
import { getAuthorBySlug } from '../actions'
import { authorKeys } from '../constants/query-keys'

export function useAuthorBySlug(slug: string) {
    return useQuery({
        queryKey: authorKeys.detail(slug),
        queryFn: () => getAuthorBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}