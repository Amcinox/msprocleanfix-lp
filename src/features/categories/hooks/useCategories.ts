'use client'

import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../actions'
import { categoryKeys } from '../constants/query-keys'

export function useCategories(params: unknown) {
    return useQuery({
        queryKey: categoryKeys.list(params),
        queryFn: () => getCategories(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}