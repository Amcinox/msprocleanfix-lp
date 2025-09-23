// Query Keys for pages
export const pageKeys = {
    all: ['pages'] as const,
    lists: () => [...pageKeys.all, 'list'] as const,
    list: (filters: unknown) => [...pageKeys.lists(), filters] as const,
    details: () => [...pageKeys.all, 'detail'] as const,
    detail: (slug: string) => [...pageKeys.details(), slug] as const,
}