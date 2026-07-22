<script setup>
const metals = [
    {
        name: "Steel (HRC)",
        market: "Middle East benchmark",
        price: "$612/t",
        change: "▲ 0.9%",
        trend: "up",
    },
    {
        name: "Aluminum",
        market: "LME cash",
        price: "$2,468/t",
        change: "▼ 0.3%",
        trend: "down",
    },
    {
        name: "Copper",
        market: "LME 3-month",
        price: "$9,812/t",
        change: "▲ 1.8%",
        trend: "up",
    },
    {
        name: "Nickel",
        market: "SHFE",
        price: "$16,340/t",
        change: "▼ 0.6%",
        trend: "down",
    },
    {
        name: "Iron Ore",
        market: "62% Fe, CFR",
        price: "$104.20/t",
        change: "▲ 0.2%",
        trend: "up",
    },
    {
        name: "Gold",
        market: "Dubai spot",
        price: "$2,384/oz",
        change: "▲ 0.4%",
        trend: "up",
    },
]

const trendClasses = {
    up: "text-positive",
    down: "text-negative",
}
</script>

<template>
    <aside class="flex h-full flex-col rounded-[4px] border border-surface-light bg-surface/45 p-5 sm:p-6"
        aria-labelledby="metals-price-heading">
        <div class="flex items-center justify-between gap-4">
            <h2 id="metals-price-heading"
                class="font-ticker text-[11px] font-medium uppercase tracking-[0.17em] text-slate sm:text-xs">
                Metals Price Snapshot
            </h2>

            <time datetime="09:14"
                class="shrink-0 font-ticker text-[10px] uppercase tracking-wider text-slate sm:text-[11px]">
                GST 09:14
            </time>
        </div>

        <div class="mt-5 flex-1">
            <div v-for="metal in metals" :key="metal.name"
                class="flex items-center justify-between gap-5 border-b border-surface-light py-4 last:border-b-0">
                <div>
                    <h3 class="font-body text-[15px] font-medium text-foreground sm:text-base">
                        {{ metal.name }}
                    </h3>

                    <p class="mt-1 font-ticker text-[9px] tracking-wide text-slate sm:text-[10px]">
                        {{ metal.market }}
                    </p>
                </div>

                <div class="shrink-0 text-right">
                    <p class="font-ticker text-[14px] text-foreground sm:text-[15px]">
                        {{ metal.price }}
                    </p>

                    <p :class="trendClasses[metal.trend]" class="mt-1 font-ticker text-[9px] sm:text-[10px]">
                        {{ metal.change }}
                    </p>
                </div>
            </div>
        </div>
    </aside>
</template>