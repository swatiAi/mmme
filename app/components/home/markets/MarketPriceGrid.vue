<script setup>
defineProps({
    markets: {
        type: Array,
        default: () => [],
    },
})
</script>

<template>
    <div class="grid grid-cols-1 border-l border-t border-surface-light sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="market in markets" :key="market.name"
            class="flex min-h-[120px] flex-col justify-center border-b border-r border-surface-light bg-background/70 p-5 transition-colors duration-200 hover:bg-background">
            <h3 class="font-body text-[14px] font-medium text-foreground sm:text-[15px]">
                {{ market.name }}
            </h3>

            <p class="mt-2 font-ticker text-[18px] leading-none text-foreground sm:text-[20px]">
                {{ market.displayPrice }}

                <span v-if="market.available" class="text-[10px] text-slate sm:text-[11px]">
                    {{ market.unit }}
                </span>
            </p>

            <p :class="market.available ? 'text-positive' : 'text-slate'"
                class="mt-2 font-ticker text-[10px] sm:text-[11px]">
                {{ market.status }}
            </p>
        </article>
    </div>
</template>