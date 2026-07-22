<script setup>
const podcast = {
    title: "The Future of",
    highlightedTitle: "Green Metals",
    description: "Trends shaping the next decade",
    image: "/images/home/podcast-speaker.webp",
    alt: "The Future of Green Metals podcast host",
}

const platforms = [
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
    <aside class="relative min-h-[500px] overflow-hidden rounded-[3px] border border-surface-light bg-surface"
        aria-label="The Future of Green Metals podcast">
        <img :src="podcast.image" :alt="podcast.alt" class="absolute inset-0 size-full object-cover object-center" />

        <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/5 to-black" />

        <div class="relative flex min-h-[500px] flex-col p-5 sm:min-h-[540px] sm:p-6 2xl:h-full 2xl:min-h-0">
            <img src="/images/logo.svg" alt="Middle East Metals" class="h-auto w-[170px] object-contain sm:w-[190px]" />

            <div class="mt-auto">
                <h2 class="font-body text-[28px] font-medium leading-none text-white sm:text-[34px]">
                    {{ podcast.title }}

                    <span class="block text-gold">
                        {{ podcast.highlightedTitle }}
                    </span>
                </h2>

                <p class="mt-3 font-body text-[13px] leading-5 text-white/75 sm:text-sm">
                    {{ podcast.description }}
                </p>

                <div class="mt-4 h-px w-12 bg-gold" />

                <div class="mt-4 grid grid-cols-2 gap-2">
                    <div v-for="platform in platforms" :key="platform.label"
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
</template>