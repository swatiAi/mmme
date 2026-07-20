<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"

const marketPrices = [
    {
        name: "Steel (HRC)",
        price: "$612",
        change: "▲ 0.9%",
        changeClass: "text-positive",
    },
    {
        name: "Aluminum",
        price: "$2,468",
        change: "▼ 0.3%",
        changeClass: "text-negative",
    },
    {
        name: "Copper",
        price: "$9,812",
        change: "▲ 1.8%",
        changeClass: "text-positive",
    },
    {
        name: "Nickel",
        price: "$16,340",
        change: "▼ 0.6%",
        changeClass: "text-negative",
    },
    {
        name: "Zinc",
        price: "$2,910",
        change: "▲ 0.2%",
        changeClass: "text-positive",
    },
    {
        name: "Iron Ore",
        price: "$104.20",
        change: "▲ 0.2%",
        changeClass: "text-positive",
    },
    {
        name: "Gold",
        price: "$2,384",
        change: "▲ 0.4%",
        changeClass: "text-positive",
    },
    {
        name: "Rare Earths Idx",
        price: "184.6",
        change: "▼ 1.1%",
        changeClass: "text-negative",
    },
]
</script>

<template>
    <section class="border-b border-surface-light bg-surface py-12 lg:py-16">
        <AppContainer>
            <!-- Section heading -->
            <div class="mb-8 flex items-end justify-between gap-6">
                <div>
                    <p class="font-ticker text-[11px] uppercase tracking-[0.2em] text-gold sm:text-[12px]">
                        Core Daily-Use Destination
                    </p>

                    <h2
                        class="mt-1 text-[30px] font-semibold leading-tight text-foreground sm:text-[34px] lg:text-[38px]">
                        Markets &amp; Prices
                    </h2>
                </div>

                <NuxtLink to="/markets-and-prices"
                    class="hidden shrink-0 font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:inline-flex">
                    M3 Trader Window →
                </NuxtLink>
            </div>

            <!-- Price grid -->
            <div class="grid grid-cols-1 border-l border-t border-surface-light sm:grid-cols-2 lg:grid-cols-4">
                <article v-for="market in marketPrices" :key="market.name"
                    class="flex min-h-[120px] flex-col justify-center border-b border-r border-surface-light bg-background/70 p-5 transition-colors duration-200 hover:bg-background">
                    <h3 class="font-body text-[14px] font-medium text-foreground sm:text-[15px]">
                        {{ market.name }}
                    </h3>

                    <p class="mt-2 font-ticker text-[18px] leading-none text-foreground sm:text-[20px]">
                        {{ market.price }}
                    </p>

                    <p :class="market.changeClass" class="mt-2 font-ticker text-[10px] sm:text-[11px]">
                        {{ market.change }}
                    </p>
                </article>
            </div>

            <NuxtLink to="/markets-and-prices"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                M3 Trader Window →
            </NuxtLink>
        </AppContainer>
    </section>
</template>