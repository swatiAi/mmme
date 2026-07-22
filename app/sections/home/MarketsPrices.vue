<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"
import MarketPriceGrid from "~/components/home/markets/MarketPriceGrid.vue"

const { markets, updatedAt, status, error } = await useMarketsData()

const formattedUpdatedAt = computed(() => {
    if (!updatedAt.value) {
        return null
    }

    return new Intl.DateTimeFormat("en-AE", {
        timeZone: "Asia/Dubai",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
    }).format(new Date(updatedAt.value))
})
</script>

<template>
    <section class="border-b border-surface-light bg-surface py-12 lg:py-16">
        <AppContainer>
            <div class="mb-8 flex items-end justify-between gap-6">
                <div>
                    <p class="font-ticker text-[11px] uppercase tracking-[0.2em] text-gold sm:text-[12px]">
                        Core Daily-Use Destination
                    </p>

                    <h2
                        class="mt-1 text-[30px] font-semibold leading-tight text-foreground sm:text-[34px] lg:text-[38px]">
                        Markets &; Prices
                    </h2>

                    <p v-if="formattedUpdatedAt" class="mt-2 font-ticker text-[10px] text-slate">
                        AED prices · Updated {{ formattedUpdatedAt }}
                    </p>

                    <p v-else-if="error" class="mt-2 font-ticker text-[10px] text-negative">
                        Market prices are temporarily unavailable.
                    </p>
                </div>

                <NuxtLink to="/markets-and-prices"
                    class="hidden shrink-0 font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:inline-flex">
                    M3 Trader Window →
                </NuxtLink>
            </div>

            <div v-if="status === 'pending'"
                class="grid min-h-[240px] place-items-center border border-surface-light bg-background/70">
                <p class="font-ticker text-xs text-muted">
                    Loading AED market prices...
                </p>
            </div>

            <MarketPriceGrid v-else :markets="markets" />

            <NuxtLink to="/markets-and-prices"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                M3 Trader Window →
            </NuxtLink>
        </AppContainer>
    </section>
</template>