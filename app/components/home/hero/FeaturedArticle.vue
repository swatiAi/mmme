<script setup>
const article = {
    date: "03 July 2026",
    title:
        "Gulf mills accelerate green steel pivot as carbon border rules near",
    description:
        "Saudi and Emirati producers are locking in low-carbon capacity ahead of EU CBAM expansion, reshaping capital plans across the region's five largest integrated mills.",
    readTime: "7 min read",
    author: "ME Metals Desk",
    updatedAt: "Updated 09:14 GST",
    image: "/images/home/green-steel-mill.webp",
    alt: "Steel coils inside a Gulf steel production facility",
    to: "/news/gulf-mills-accelerate-green-steel-pivot",
}
</script>

<template>
    <article class="flex h-full flex-col">
        <p class="font-ticker text-[10px] uppercase tracking-[0.2em] text-gold sm:text-[11px] lg:text-xs">
            Today in Middle East Metals — {{ article.date }}
        </p>

        <h1
            class="mt-4 text-[36px] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-[44px] lg:text-[48px] 2xl:text-[52px]">
            {{ article.title }}
        </h1>

        <p class="mt-5 font-body text-[15px] leading-7 text-muted sm:text-base lg:text-lg lg:leading-8">
            {{ article.description }}
        </p>

        <div
            class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-ticker text-[10px] uppercase tracking-wider text-gold sm:gap-x-5 sm:text-[11px]">
            <span>{{ article.readTime }}</span>
            <span aria-hidden="true">•</span>
            <span>{{ article.author }}</span>
            <span aria-hidden="true">•</span>
            <span>{{ article.updatedAt }}</span>
        </div>

        <NuxtLink :to="article.to" class="group mt-5 block overflow-hidden rounded-[3px] border border-surface-light">
            <img :src="article.image" :alt="article.alt"
                class="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-[300px] lg:h-[380px] xl:h-[400px] 2xl:h-auto 2xl:aspect-[2.6/1]" />
        </NuxtLink>
    </article>
</template>