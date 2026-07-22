<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"
import FeaturedAnalysisCard from "~/components/home/analysis/FeaturedAnalysisCard.vue"
import AnalysisList from "~/components/home/analysis/AnalysisList.vue"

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

            <div class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
                <FeaturedAnalysisCard :analysis="featuredAnalysis" />
                <AnalysisList :items="analysisItems" />
            </div>

            <NuxtLink to="/analysis"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                View all analysis →
            </NuxtLink>
        </AppContainer>
    </section>
</template>