<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"

const metals = [
    {
        name: "Steel (HRC)",
        market: "Middle East benchmark",
        price: "$612/t",
        change: "▲ 0.9%",
        changeClass: "text-positive",
    },
    {
        name: "Aluminum",
        market: "LME cash",
        price: "$2,468/t",
        change: "▼ 0.3%",
        changeClass: "text-negative",
    },
    {
        name: "Copper",
        market: "LME 3-month",
        price: "$9,812/t",
        change: "▲ 1.8%",
        changeClass: "text-positive",
    },
    {
        name: "Nickel",
        market: "SHFE",
        price: "$16,340/t",
        change: "▼ 0.6%",
        changeClass: "text-negative",
    },
    {
        name: "Iron Ore",
        market: "62% Fe, CFR",
        price: "$104.20/t",
        change: "▲ 0.2%",
        changeClass: "text-positive",
    },
    {
        name: "Gold",
        market: "Dubai spot",
        price: "$2,384/oz",
        change: "▲ 0.4%",
        changeClass: "text-positive",
    },
]

const podcastPlatforms = [
    {
        label: "YouTube",
        icon: "simple-icons:youtube",
        iconClass: "text-[#FF0000]",
    },
    {
        label: "Spotify",
        icon: "simple-icons:spotify",
        iconClass: "text-[#1ED760]",
    },
    {
        label: "Podcasts",
        icon: "simple-icons:applepodcasts",
        iconClass: "text-[#A855F7]",
    },
    {
        label: "STC Bank",
        icon: "lucide:landmark",
        iconClass: "text-positive",
    },
]
</script>

<template>
    <section class="border-b border-surface-light bg-background py-10 sm:py-12 lg:py-14">
        <AppContainer>
            <div
                class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 2xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.95fr)_minmax(260px,0.7fr)] 2xl:gap-10">
                <!-- Featured article -->
                <article class="flex flex-col lg:col-span-2 2xl:col-span-1">
                    <p class="font-ticker text-[10px] uppercase tracking-[0.2em] text-gold sm:text-[11px] lg:text-xs">
                        Today in Middle East Metals — 03 July 2026
                    </p>

                    <h1
                        class="mt-4 text-[36px] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-[44px] lg:text-[48px] 2xl:text-[52px]">
                        Gulf mills accelerate green steel pivot as carbon border rules near
                    </h1>

                    <p class="mt-5 font-body text-[15px] leading-7 text-muted sm:text-base lg:text-lg lg:leading-8">
                        Saudi and Emirati producers are locking in low-carbon capacity ahead
                        of EU CBAM expansion, reshaping capital plans across the region's
                        five largest integrated mills.
                    </p>

                    <div
                        class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-ticker text-[10px] uppercase tracking-wider text-gold sm:gap-x-5 sm:text-[11px]">
                        <span>7 min read</span>
                        <span aria-hidden="true">•</span>
                        <span>ME Metals Desk</span>
                        <span aria-hidden="true">•</span>
                        <span>Updated 09:14 GST</span>
                    </div>

                    <NuxtLink to="/news/gulf-mills-accelerate-green-steel-pivot"
                        class="group mt-5 block overflow-hidden rounded-[3px] border border-surface-light">
                        <img src="/images/home/green-steel-mill.webp"
                            alt="Steel coils inside a Gulf steel production facility"
                            class="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-[300px] lg:h-[380px] xl:h-[400px] 2xl:h-auto 2xl:aspect-[2.6/1]" />
                    </NuxtLink>
                </article>

                <!-- Metals price snapshot -->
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

                                <p :class="metal.changeClass" class="mt-1 font-ticker text-[9px] sm:text-[10px]">
                                    {{ metal.change }}
                                </p>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Podcast promotion -->
                <aside
                    class="relative min-h-[500px] overflow-hidden rounded-[3px] border border-surface-light bg-surface"
                    aria-label="The Future of Green Metals podcast">
                    <img src="/images/home/podcast-speaker.webp" alt="The Future of Green Metals podcast host"
                        class="absolute inset-0 size-full object-cover object-center" />

                    <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/5 to-black" />

                    <div
                        class="relative flex min-h-[500px] flex-col p-5 sm:min-h-[540px] sm:p-6 2xl:h-full 2xl:min-h-0">
                        <img src="/images/logo.svg" alt="Middle East Metals"
                            class="h-auto w-[170px] object-contain sm:w-[190px]" />

                        <div class="mt-auto">
                            <h2 class="font-body text-[28px] font-medium leading-none text-white sm:text-[34px]">
                                The Future of
                                <span class="block text-gold">
                                    Green Metals
                                </span>
                            </h2>

                            <p class="mt-3 font-body text-[13px] leading-5 text-white/75 sm:text-sm">
                                Trends shaping the next decade
                            </p>

                            <div class="mt-4 h-px w-12 bg-gold" />

                            <div class="mt-4 grid grid-cols-2 gap-2">
                                <div v-for="platform in podcastPlatforms" :key="platform.label"
                                    class="flex min-h-10 items-center gap-2 rounded-[4px] border border-white/40 bg-black/40 px-2.5">
                                    <Icon :name="platform.icon" :class="platform.iconClass" class="size-5 shrink-0" />

                                    <span class="font-body text-[11px] font-medium text-white sm:text-xs">
                                        {{ platform.label }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </AppContainer>
    </section>
</template>