'use client'

import { useQuery } from '@tanstack/react-query'
import { getRelatedArticles } from '../actions'
import { articleKeys } from '../constants/query-keys'

export function useRelatedArticles(
    articleId: string,
    categoryId: string | null,
    limit: number = 3
) {
    return useQuery({
        queryKey: articleKeys.related(articleId, categoryId, limit),
        queryFn: () => getRelatedArticles(articleId, categoryId, limit),
        enabled: !!articleId,
        staleTime: 1000 * 60 * 10, // 10 minutes
    })
}