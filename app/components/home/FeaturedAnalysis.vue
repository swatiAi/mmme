<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"

const featuredAnalysis = {
    eyebrow: "Investment Outlook",
    title: "Why Gulf sovereign wealth funds are quietly building metals portfolios",
    description:
        "Beyond oil diversification, SWFs across the region are taking direct stakes in processing and battery-metals supply chains — a shift with implications for pricing power and project financing across the GCC.",
    author: "Magribi Opinion · S. Al-Rashid",
    image: "/images/home/featured-analysis.webp",
    alt: "Gulf investment leaders discussing metals portfolios",
    to: "/analysis/gulf-sovereign-wealth-funds-metals-portfolios",
}

const analysisItems = [
    {
        title: "Rare earths: the Gulf's overlooked supply-chain bet",
        category: "Weekly Market Note",
        to: "/analysis/gulf-rare-earths-supply-chain",
    },
    {
        title: "Interview: Egypt's mining minister on the new concessions framework",
        category: "Minister Interview",
        to: "/analysis/egypt-mining-minister-interview",
    },
    {
        title: "Hydrogen-DRI steelmaking — the economics, region by region",
        category: "Thematic Deep Dive",
        to: "/analysis/hydrogen-dri-steelmaking-economics",
    },
    {
        title: "AI signal: copper spreads point to Q3 restocking cycle",
        category: "AI-Generated Signal",
        to: "/analysis/copper-spreads-q3-restocking-cycle",
    },
]
</script>

<template>
    <section class="border-b border-surface-light bg-background py-12 lg:py-16">
        <AppContainer>
            <!-- Section heading -->
            <div class="mb-8 flex items-end justify-between gap-6">
                <div>
                    <p class="font-ticker text-[11px] uppercase tracking-[0.2em] text-gold sm:text-[12px]">
                        Thought Leadership
                    </p>

                    <h2
                        class="mt-1 text-[30px] font-semibold leading-tight text-foreground sm:text-[34px] lg:text-[38px]">
                        Featured Analysis &amp; Opinion
                    </h2>
                </div>

                <NuxtLink to="/analysis"
                    class="hidden shrink-0 font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:inline-flex">
                    View all analysis →
                </NuxtLink>
            </div>

            <!-- Two containers -->
            <div class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
                <!-- Container 1: Featured analysis -->
                <article
                    class="flex h-full flex-col overflow-hidden rounded-[4px] border border-surface-light bg-surface/45">
                    <NuxtLink :to="featuredAnalysis.to" class="group block overflow-hidden">
                        <img :src="featuredAnalysis.image" :alt="featuredAnalysis.alt"
                            class="aspect-[3.15/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                    </NuxtLink>

                    <div class="flex flex-1 flex-col p-5 sm:p-6">
                        <p class="font-ticker text-[10px] uppercase tracking-[0.18em] text-gold sm:text-[11px]">
                            {{ featuredAnalysis.eyebrow }}
                        </p>

                        <h3 class="mt-3 text-[26px] font-semibold leading-[1.1] text-foreground sm:text-[30px]">
                            <NuxtLink :to="featuredAnalysis.to" class="transition-colors duration-200 hover:text-gold">
                                {{ featuredAnalysis.title }}
                            </NuxtLink>
                        </h3>

                        <p class="mt-4 font-body text-[15px] leading-7 text-muted sm:text-base">
                            {{ featuredAnalysis.description }}
                        </p>

                        <p class="mt-auto pt-5 font-ticker text-[10px] uppercase tracking-wide text-slate">
                            {{ featuredAnalysis.author }}
                        </p>
                    </div>
                </article>

                <!-- Container 2: Analysis list -->
                <div class="flex h-full flex-col">
                    <article v-for="(item, index) in analysisItems" :key="item.title"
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
            </div>

            <NuxtLink to="/analysis"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                View all analysis →
            </NuxtLink>
        </AppContainer>
    </section>
</template>