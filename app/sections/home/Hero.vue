<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"
import FeaturedArticle from "~/components/home/hero/FeaturedArticle.vue"
import MetalsPriceSnapshot from "~/components/home/hero/MetalsPriceSnapshot.vue"
import PodcastPromotion from "~/components/home/hero/PodcastPromotion.vue"
</script>

<template>
    <section class="border-b border-surface-light bg-background py-10 sm:py-12 lg:py-14">
        <AppContainer>
            <div
                class="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 2xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.95fr)_minmax(260px,0.7fr)] 2xl:gap-10">
                <FeaturedArticle />
                <MetalsPriceSnapshot />
                <PodcastPromotion />
            </div>
        </AppContainer>
    </section>
</template>