<script setup>
defineProps({
    items: {
        type: Array,
        required: true,
    },
})
</script>

<template>
    <div class="flex h-full flex-col">
        <article v-for="(item, index) in items" :key="item.title"
            class="grid grid-cols-[32px_1fr] gap-4 border-b border-surface-light py-4 first:pt-0">
            <span class="font-ticker text-[10px] text-slate sm:text-[11px]">
                {{ String(index + 1).padStart(2, "0") }}
            </span>

            <div>
                <h3 class="font-body text-[15px] font-medium leading-6 text-foreground sm:text-base">
                    <NuxtLink :to="item.to" class="transition-colors duration-200 hover:text-gold">
                        {{ item.title }}
                    </NuxtLink>
                </h3>

                <p class="mt-2 font-ticker text-[10px] uppercase tracking-wide text-gold">
                    {{ item.category }}
                </p>
            </div>
        </article>
    </div>
</template>