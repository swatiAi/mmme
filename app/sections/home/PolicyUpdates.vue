<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"
import PolicyUpdateCard from "~/components/home/policy/PolicyUpdateCard.vue"

const policyUpdates = [
    {
        country: "Saudi Arabia",
        title:
            "Ministry proposes revised mining investment law for downstream processing",
        description:
            "Draft amendments extend tax incentives to firms building domestic smelting and refining capacity rather than exporting raw concentrate.",
        category: "Regulation",
        publishedAt: "2H ago",
        image: "/images/home/policy-saudi-arabia.webp",
        alt: "Saudi Arabian mining and steel industries",
        to: "/news/saudi-mining-investment-law",
    },
    {
        country: "UAE",
        title: "Abu Dhabi sets 2030 target for 40% low-carbon aluminum output",
        description:
            "New industrial strategy ties smelter licensing to renewable power sourcing, with phased compliance milestones from 2027.",
        category: "Policy",
        publishedAt: "5H ago",
        image: "/images/home/policy-uae.webp",
        alt: "Industrial facilities in Abu Dhabi",
        to: "/news/abu-dhabi-low-carbon-aluminum-target",
    },
    {
        country: "Oman",
        title: "Duqm free zone waives export duty on processed copper cathode",
        description:
            "The move is designed to pull downstream copper investment away from raw ore export toward in-country cathode production.",
        category: "Trade",
        publishedAt: "1D ago",
        image: "/images/home/policy-oman.webp",
        alt: "Duqm industrial free zone in Oman",
        to: "/news/duqm-copper-cathode-export-duty",
    },
]
</script>

<template>
    <section class="bg-background py-12 lg:py-16">
        <AppContainer>
            <!-- Section heading -->
            <div class="mb-8 flex items-end justify-between gap-6">
                <div>
                    <p class="font-ticker text-[11px] uppercase tracking-[0.2em] text-gold sm:text-[12px]">
                        Regulation &amp; Policy
                    </p>

                    <h2
                        class="mt-1 text-[30px] font-semibold leading-tight text-foreground sm:text-[34px] lg:text-[38px]">
                        Government &amp; Policy Updates
                    </h2>
                </div>

                <NuxtLink to="/countries-and-policy"
                    class="hidden shrink-0 font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:inline-flex">
                    All policy updates →
                </NuxtLink>
            </div>

            <!-- Policy cards -->
            <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                <PolicyUpdateCard v-for="update in policyUpdates" :key="update.title" :update="update" />
            </div>

            <!-- Mobile link -->
            <NuxtLink to="/countries-and-policy"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                All policy updates →
            </NuxtLink>
        </AppContainer>
    </section>
</template>