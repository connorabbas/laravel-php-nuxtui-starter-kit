import { computed, ref, watch } from 'vue'

type UserQuery = App.Data.Users.UserIndexQueryData
type UserFilters = Omit<UserQuery, 'page' | 'perPage' | 'sort'>

export type UserFilterDraft = UserFilters & { userIds: string[] }

const emptyFilters: UserFilters = {
    search: null,
    userIds: null,
    verified: null,
    verifiedAt: null,
    createdFrom: null,
    createdUntil: null,
}

export function useUserFilters(query: UserQuery, applyQuery: () => void) {
    const filtersOpen = ref(false)
    const filterDraft = ref<UserFilterDraft>({ ...emptyFilters, userIds: [] })

    const activeFilterCount = computed(
        () =>
            [
                query.search,
                query.userIds?.length,
                query.verified !== null,
                query.verifiedAt,
                query.createdFrom || query.createdUntil,
            ].filter(Boolean).length,
    )

    watch(filtersOpen, (open) => {
        if (open) {
            filterDraft.value = {
                search: query.search,
                userIds: [...(query.userIds ?? [])],
                verified: query.verified,
                verifiedAt: query.verifiedAt,
                createdFrom: query.createdFrom,
                createdUntil: query.createdUntil,
            }
        }
    })

    function submitFilters(filters: UserFilters): void {
        Object.assign(query, filters)
        filtersOpen.value = false
        applyQuery()
    }

    function applyFilters(): void {
        const { userIds, ...filters } = filterDraft.value

        submitFilters({ ...filters, userIds: userIds.length > 0 ? [...userIds] : null })
    }

    function clearFilters(): void {
        submitFilters(emptyFilters)
    }

    return { activeFilterCount, applyFilters, clearFilters, filterDraft, filtersOpen }
}
