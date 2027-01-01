<script setup lang="ts">
import { today } from '@internationalized/date'
import { usePage } from '@inertiajs/vue3'
import { computed, useId } from 'vue'
import DatePicker from '@/components/DatePicker.vue'
import DateRangePicker from '@/components/DateRangePicker.vue'
import type { UserFilterDraft } from '@/composables/useUserFilters'
import { verifiedFilterItems } from '@/utils/userPagination'

defineProps<{
    userFilterOptions: App.Data.FilterOptionData[]
    activeFilterCount: number
    processing: boolean
}>()

const emit = defineEmits<{
    apply: []
    clear: []
}>()

const draft = defineModel<UserFilterDraft>({ required: true })
const open = defineModel<boolean>('open', { required: true })

const formId = useId()
const page = usePage()
const timeZone = computed(() => page.props.config.timezone)
const maxFilterDate = computed(() => today(timeZone.value))
</script>

<template>
    <USlideover
        v-model:open="open"
        title="Filter users"
        description="Choose filters, then apply them to refresh the results."
        :ui="{ footer: 'justify-end' }"
    >
        <UButton
            type="button"
            label="Filters"
            color="neutral"
            variant="subtle"
            icon="i-lucide-sliders-horizontal"
            :disabled="processing"
        >
            <template
                v-if="activeFilterCount > 0"
                #trailing
            >
                <UBadge
                    color="primary"
                    variant="subtle"
                    size="xs"
                    :label="String(activeFilterCount)"
                />
            </template>
        </UButton>

        <template #body>
            <form
                :id="formId"
                class="space-y-5"
                @submit.prevent="emit('apply')"
            >
                <UFormField label="Search">
                    <UInput
                        v-model.trim.nullable="draft.search"
                        icon="i-lucide-search"
                        placeholder="Search name or email..."
                        class="w-full"
                    />
                </UFormField>

                <UFormField
                    label="Specific users"
                    description="This loads users as an illustrative multi-select filter. Large production datasets should use a remote-search selector."
                >
                    <USelect
                        v-model="draft.userIds"
                        multiple
                        :items="userFilterOptions"
                        placeholder="Any user"
                        class="w-full"
                    />
                </UFormField>

                <UFormField label="Verification status">
                    <USelect
                        :model-value="draft.verified ?? 'any'"
                        :items="verifiedFilterItems"
                        class="w-full"
                        @update:model-value="draft.verified = typeof $event === 'boolean' ? $event : null"
                    />
                </UFormField>

                <UFormField
                    label="Verified on"
                    description="Matches users verified on this exact day."
                >
                    <DatePicker
                        v-model="draft.verifiedAt"
                        :max-value="maxFilterDate"
                        :time-zone="timeZone"
                    />
                </UFormField>

                <UFormField label="Created">
                    <DateRangePicker
                        v-model:start="draft.createdFrom"
                        v-model:end="draft.createdUntil"
                        :max-value="maxFilterDate"
                        :time-zone="timeZone"
                    />
                </UFormField>
            </form>
        </template>

        <template #footer>
            <UButton
                type="button"
                label="Clear"
                color="neutral"
                variant="outline"
                icon="i-lucide-rotate-ccw"
                :disabled="processing"
                @click="emit('clear')"
            />

            <UButton
                type="submit"
                :form="formId"
                label="Apply filters"
                icon="i-lucide-search"
                :loading="processing"
            />
        </template>
    </USlideover>
</template>
