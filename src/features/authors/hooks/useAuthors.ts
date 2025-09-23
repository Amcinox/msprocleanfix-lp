'use client'

import { useQuery } from '@tanstack/react-query'
import { getAuthors } from '../actions'
import { authorKeys } from '../constants/query-keys'
import type { GetAuthorsClient } from '../schemas'

export function useAuthors(params: GetAuthorsClient) {
    return useQuery({
        queryKey: authorKeys.list(params),
        queryFn: () => getAuthors(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}