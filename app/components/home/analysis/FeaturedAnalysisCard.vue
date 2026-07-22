<script setup>
defineProps({
    analysis: {
        type: Object,
        required: true,
    },
})
</script>

<template>
    <article class="flex h-full flex-col overflow-hidden rounded-[4px] border border-surface-light bg-surface/45">
        <NuxtLink :to="analysis.to" class="group block overflow-hidden">
            <img :src="analysis.image" :alt="analysis.alt"
                class="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:aspect-[2.5/1] xl:aspect-[3.15/1]" />
        </NuxtLink>

        <div class="flex flex-1 flex-col p-5 sm:p-6">
            <p class="font-ticker text-[10px] uppercase tracking-[0.18em] text-gold sm:text-[11px]">
                {{ analysis.eyebrow }}
            </p>

            <h3 class="mt-3 text-[26px] font-semibold leading-[1.1] text-foreground sm:text-[30px]">
                <NuxtLink :to="analysis.to" class="transition-colors duration-200 hover:text-gold">
                    {{ analysis.title }}
                </NuxtLink>
            </h3>

            <p class="mt-4 font-body text-[15px] leading-7 text-muted sm:text-base">
                {{ analysis.description }}
            </p>

            <p class="mt-auto pt-5 font-ticker text-[10px] uppercase tracking-wide text-slate">
                {{ analysis.author }}
            </p>
        </div>
    </article>
</template>