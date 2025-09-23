'use client'

import { useQuery } from '@tanstack/react-query'
import { getArticleBySlug } from '../actions'
import { articleKeys } from '../constants/query-keys'

export function useArticleBySlug(slug: string) {
    return useQuery({
        queryKey: articleKeys.detail(slug),
        queryFn: () => getArticleBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}