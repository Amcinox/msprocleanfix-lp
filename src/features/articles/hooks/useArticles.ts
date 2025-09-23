'use client'

import { useQuery } from '@tanstack/react-query'
import { getArticles } from '../actions'
import { articleKeys } from '../constants/query-keys'
import type { GetArticlesClient } from '../schemas'

export function useArticles(params: GetArticlesClient) {
    return useQuery({
        queryKey: articleKeys.list(params),
        queryFn: () => getArticles(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}