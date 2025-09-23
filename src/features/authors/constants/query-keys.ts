// Query Keys for authors
export const authorKeys = {
    all: ['authors'] as const,
    lists: () => [...authorKeys.all, 'list'] as const,
    list: (filters: unknown) => [...authorKeys.lists(), filters] as const,
    details: () => [...authorKeys.all, 'detail'] as const,
    detail: (slug: string) => [...authorKeys.details(), slug] as const,
}