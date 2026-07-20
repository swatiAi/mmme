<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"

const insight = {
    eyebrow: "AI Insight of the Day — Clearly Labeled, Human-Reviewed",
    title:
        "Copper–aluminum spread signals early-cycle industrial restocking across the GCC",
    description:
        "Model output derived from LME/SHFE spread data, Gulf shipping manifests, and mill utilization rates.",
    confidence:
        "Confidence: moderate-high. Reviewed by the M3 markets desk before publication.",
    image: "/images/home/ai-insight-copper.webp",
    alt: "Copper sheets stored at an industrial shipping port",
    to: "/analysis/copper-aluminum-industrial-restocking",
}
</script>

<template>
    <section class="bg-surface-light py-10 sm:py-12 lg:py-14">
        <AppContainer>
            <article class="overflow-hidden rounded-[4px] border border-gold/70 bg-background/25 p-5 sm:p-7 lg:p-8">
                <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.7fr_0.8fr] lg:gap-12">
                    <!-- Insight content -->
                    <div class="flex items-start gap-5 sm:gap-6">
                        <div
                            class="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold font-ticker text-[10px] uppercase text-gold sm:size-14 sm:text-[11px]">
                            AI
                        </div>

                        <div>
                            <p
                                class="font-ticker text-[10px] uppercase leading-5 tracking-[0.18em] text-gold sm:text-[11px]">
                                {{ insight.eyebrow }}
                            </p>

                            <h2
                                class="mt-2 text-[24px] font-semibold leading-[1.15] text-foreground sm:text-[28px] lg:text-[30px]">
                                <NuxtLink :to="insight.to" class="transition-colors duration-200 hover:text-gold">
                                    {{ insight.title }}
                                </NuxtLink>
                            </h2>

                            <p class="mt-3 font-body text-[14px] leading-6 text-muted sm:text-[15px]">
                                {{ insight.description }}
                            </p>

                            <p class="mt-1 font-body text-[13px] leading-5 text-slate sm:text-[14px]">
                                {{ insight.confidence }}
                            </p>
                        </div>
                    </div>

                    <!-- Insight image -->
                    <NuxtLink :to="insight.to" class="group block overflow-hidden rounded-[2px]">
                        <img :src="insight.image" :alt="insight.alt"
                            class="aspect-[1.75/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </NuxtLink>
                </div>
            </article>
        </AppContainer>
    </section>
</template>