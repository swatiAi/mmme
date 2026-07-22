<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"
import AiInsightCard from "~/components/home/ai-insight/AiInsightCard.vue"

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
            <AiInsightCard :insight="insight" />
        </AppContainer>
    </section>
</template>