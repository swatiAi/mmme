<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"

const footerGroups = [
    {
        title: "Platform",
        links: [
            { label: "About Us", to: "/about" },
            { label: "Editorial Policy", to: "/editorial-policy" },
            { label: "Methodology", to: "/methodology" },
            { label: "Advisory Board", to: "/advisory-board" },
            { label: "Careers", to: "/careers" },
        ],
    },
    {
        title: "Coverage",
        links: [
            { label: "Markets & Prices", to: "/markets-and-prices" },
            { label: "Research & Reports", to: "/research-and-reports" },
            { label: "Projects & Assets", to: "/projects-and-assets" },
            { label: "Countries & Policy", to: "/countries-and-policy" },
        ],
    },
    {
        title: "ESG & Innovation",
        links: [
            { label: "Green Steel", to: "/green-steel" },
            { label: "Low-Carbon Aluminum", to: "/low-carbon-aluminum" },
            { label: "AI in Mining & Metals", to: "/ai-in-mining-and-metals" },
            { label: "Digital Twins", to: "/digital-twins" },
        ],
    },
    {
        title: "Business",
        links: [
            { label: "Subscriptions", to: "/subscriptions" },
            { label: "Enterprise / Government", to: "/enterprise" },
            { label: "API Access", to: "/api-access" },
            { label: "Data Licensing", to: "/data-licensing" },
            { label: "Advertise / Partner", to: "/advertise" },
        ],
    },
]

const socialLinks = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com",
        icon: "simple-icons:linkedin",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com",
        icon: "simple-icons:instagram",
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com",
        icon: "simple-icons:facebook",
    },
    {
        label: "X",
        href: "https://x.com",
        icon: "simple-icons:x",
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com",
        icon: "simple-icons:youtube",
    },
]
</script>

<template>
    <footer class="border-t border-surface-light bg-background">
        <AppContainer>
            <div class="py-12 lg:py-16">
                <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-12">
                    <!-- Brand -->
                    <div>
                        <NuxtLink to="/" aria-label="Middle East Metals home" class="inline-flex">
                            <img src="/images/logo.svg" alt="Middle East Metals"
                                class="h-auto w-[240px] object-contain" />
                        </NuxtLink>

                        <p class="mt-5 font-body text-[15px] leading-7 text-muted sm:text-base">
                            The reference platform for Middle East metals markets, projects,
                            and policy — built metals-first, region-first.
                        </p>

                        <div class="mt-5 flex items-center gap-3">
                            <a v-for="social in socialLinks" :key="social.label" :href="social.href"
                                :aria-label="social.label" target="_blank" rel="noopener noreferrer"
                                class="flex size-8 items-center justify-center text-foreground transition-colors duration-200 hover:text-gold">
                                <Icon :name="social.icon" class="size-6" />
                            </a>
                        </div>
                    </div>

                    <!-- Footer navigation -->
                    <div v-for="group in footerGroups" :key="group.title">
                        <h2
                            class="font-ticker text-[11px] font-medium uppercase tracking-[0.18em] text-slate sm:text-[12px]">
                            {{ group.title }}
                        </h2>

                        <ul class="mt-5 space-y-4">
                            <li v-for="link in group.links" :key="link.label">
                                <NuxtLink :to="link.to"
                                    class="font-body text-[15px] text-muted transition-colors duration-200 hover:text-gold sm:text-base">
                                    {{ link.label }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Copyright -->
                <div
                    class="mt-10 flex flex-col gap-4 border-t border-surface-light pt-6 font-ticker text-[10px] uppercase leading-5 tracking-wide text-slate sm:text-[11px] lg:flex-row lg:items-center lg:justify-between">
                    <p>
                        © 2026 Metals Monitor Middle East. All rights reserved.
                    </p>

                    <p>
                        Prices delayed 15 min — professional subscribers receive live feed
                    </p>
                </div>
            </div>
        </AppContainer>
    </footer>
</template>