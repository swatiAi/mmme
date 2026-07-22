<script setup>
defineProps({
    update: {
        type: Object,
        required: true,
    },
})
</script>

<template>
    <article class="flex h-full flex-col rounded-[4px] border border-surface-light bg-surface/45 p-5">
        <NuxtLink :to="update.to" class="group block overflow-hidden rounded-[2px]">
            <img :src="update.image" :alt="update.alt"
                class="aspect-[2.75/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </NuxtLink>

        <p class="mt-4 font-ticker text-[10px] uppercase tracking-[0.16em] text-gold sm:text-[11px]">
            {{ update.country }}
        </p>

        <h3 class="mt-2 text-[20px] font-semibold leading-[1.2] text-foreground sm:text-[22px]">
            <NuxtLink :to="update.to" class="transition-colors duration-200 hover:text-gold">
                {{ update.title }}
            </NuxtLink>
        </h3>

        <p class="mt-4 font-body text-[14px] leading-6 text-muted sm:text-[15px]">
            {{ update.description }}
        </p>

        <div
            class="mt-auto flex items-center justify-between gap-4 pt-6 font-ticker text-[10px] uppercase tracking-wide text-slate">
            <span>{{ update.category }}</span>
            <span>{{ update.publishedAt }}</span>
        </div>
    </article>
</template>