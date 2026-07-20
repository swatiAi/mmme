<script setup>
import { ref, watch } from "vue"
import AppContainer from "~/components/ui/AppContainer.vue"

const route = useRoute()
const mobileMenuOpen = ref(false)

const navigationItems = [
    {
        label: "Markets & Prices",
        to: "/markets-and-prices",
    },
    {
        label: "News",
        to: "/news",
    },
    {
        label: "Research & Reports",
        to: "/research-and-reports",
    },
    {
        label: "Projects & Assets",
        to: "/projects-and-assets",
    },
    {
        label: "Countries & Policy",
        to: "/countries-and-policy",
    },
    {
        label: "ESG",
        to: "/esg",
    },
    {
        label: "Tech & Innovation",
        to: "/tech-and-innovation",
    },
    {
        label: "Events",
        to: "/events",
    },
]

const tickerItems = [
    {
        label: "UAE announces $2.1B green steel investment in Ruwais",
        class: "text-muted",
    },
    {
        label: "LME COPPER ▲ 1.8%",
        class: "text-positive",
    },
    {
        label: "Saudi Arabia opens review of copper export tariff",
        class: "text-muted",
    },
    {
        label: "SHFE NICKEL ▼ 0.6%",
        class: "text-negative",
    },
    {
        label: "Oman aluminium smelter expansion enters phase two",
        class: "text-muted",
    },
    {
        label: "DUBAI GOLD ▲ 0.4%",
        class: "text-positive",
    },
]

const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
}

watch(
    () => route.fullPath,
    () => {
        mobileMenuOpen.value = false
    },
)
</script>

<template>
    <header class="relative z-50 w-full bg-background">
        <!-- Mobile moving announcement -->
        <div class="overflow-hidden bg-gold text-background md:hidden">
            <div class="group flex min-h-9 items-center overflow-hidden">
                <div
                    class="flex w-max animate-ticker motion-reduce:animate-none group-hover:[animation-play-state:paused]">
                    <div v-for="group in 2" :key="group" class="flex shrink-0 items-center" :aria-hidden="group === 2">
                        <p class="whitespace-nowrap px-10 font-ticker text-[10px] tracking-wide">
                            Middle East Metals Intelligence — Live coverage from Gulf trading
                            floors
                        </p>

                        <span class="size-1 rounded-full bg-background/60" />
                    </div>
                </div>
            </div>
        </div>

        <!-- Tablet and desktop information bar -->
        <div class="hidden bg-gold text-background md:block">
            <AppContainer>
                <div class="flex min-h-9 items-center justify-between gap-5 font-ticker text-xs tracking-wide">
                    <p class="min-w-0 flex-1 truncate">
                        Middle East Metals Intelligence — Live coverage from Gulf trading
                        floors
                    </p>

                    <div class="flex shrink-0 items-center gap-6">
                        <button type="button" class="transition-opacity hover:opacity-70">
                            EN
                        </button>

                        <button type="button" class="transition-opacity hover:opacity-70">
                            AED
                        </button>

                        <NuxtLink to="/advertise" class="transition-opacity hover:opacity-70">
                            Advertise / Partner
                        </NuxtLink>

                        <NuxtLink to="/data-licensing" class="transition-opacity hover:opacity-70">
                            Data Licensing
                        </NuxtLink>
                    </div>
                </div>
            </AppContainer>
        </div>

        <!-- Main navigation -->
        <div class="relative border-b border-surface-light">
            <AppContainer>
                <div class="flex min-h-[88px] items-center justify-between gap-6">
                    <!-- Logo -->
                    <NuxtLink to="/" aria-label="Middle East Metals home" class="shrink-0">
                        <img src="/images/logo.svg" alt="Middle East Metals"
                            class="h-auto w-[170px] object-contain sm:w-[200px]" />
                    </NuxtLink>

                    <!-- Desktop navigation -->
                    <nav aria-label="Main navigation"
                        class="hidden min-w-0 flex-1 items-center justify-center gap-4 px-4 min-[1700px]:flex">
                        <NuxtLink v-for="item in navigationItems" :key="item.label" :to="item.to"
                            class="group flex shrink-0 items-center gap-1.5 whitespace-nowrap font-body text-[13px] font-medium text-muted transition-colors duration-200 hover:text-foreground"
                            active-class="text-foreground">
                            <span>{{ item.label }}</span>

                            <span
                                class="text-[14px] leading-none text-gold transition-transform duration-200 group-hover:translate-y-0.5">
                                ▼
                            </span>
                        </NuxtLink>
                    </nav>

                    <!-- Desktop actions -->
                    <div class="hidden shrink-0 items-center gap-4 min-[1700px]:flex">
                        <form role="search"
                            class="flex h-11 w-[180px] items-center gap-2.5 rounded-[5px] border border-surface-light bg-surface/40 px-3.5"
                            @submit.prevent>
                            <Icon name="lucide:search" class="size-4 shrink-0 text-slate" />

                            <input type="search" aria-label="Search the website" placeholder="Search metals..."
                                class="min-w-0 flex-1 bg-transparent font-ticker text-[11px] text-foreground outline-none placeholder:text-slate" />
                        </form>

                        <NuxtLink to="/sign-in"
                            class="shrink-0 font-body text-sm font-medium text-foreground transition-colors hover:text-gold">
                            Sign In
                        </NuxtLink>

                        <UiButton label="Subscribe" to="/subscribe" size="small" />
                    </div>

                    <!-- Mobile and tablet menu button -->
                    <button type="button"
                        class="flex size-12 shrink-0 items-center justify-center rounded-[5px] border border-surface-light text-foreground min-[1700px]:hidden"
                        :aria-expanded="mobileMenuOpen" aria-controls="mobile-navigation" aria-label="Toggle navigation"
                        @click="toggleMobileMenu">
                        <Icon :name="mobileMenuOpen ? 'lucide:x' : 'lucide:menu'" class="size-7" />
                    </button>
                </div>
            </AppContainer>

            <!-- Mobile and tablet navigation -->
            <div v-if="mobileMenuOpen" id="mobile-navigation"
                class="absolute left-0 top-full z-50 max-h-[calc(100dvh-124px)] w-full overflow-y-auto border-b border-surface-light bg-background shadow-2xl min-[1700px]:hidden">
                <AppContainer>
                    <div class="py-6">
                        <!-- Search -->
                        <form role="search"
                            class="mb-5 flex h-12 w-full items-center gap-3 rounded-[5px] border border-surface-light bg-surface/40 px-4"
                            @submit.prevent>
                            <Icon name="lucide:search" class="size-5 shrink-0 text-slate" />

                            <input type="search" aria-label="Search the website"
                                placeholder="Search metals, companies..."
                                class="min-w-0 flex-1 bg-transparent font-ticker text-sm text-foreground outline-none placeholder:text-slate" />
                        </form>

                        <!-- Navigation links -->
                        <nav aria-label="Mobile navigation" class="flex flex-col divide-y divide-surface-light">
                            <NuxtLink v-for="item in navigationItems" :key="item.label" :to="item.to"
                                class="flex items-center justify-between py-4 font-body text-base font-medium text-muted transition-colors hover:text-foreground"
                                active-class="text-foreground">
                                <span>{{ item.label }}</span>
                                <span class="text-sm text-gold">▼</span>
                            </NuxtLink>
                        </nav>

                        <!-- Sign in and subscribe -->
                        <div class="mt-6 grid grid-cols-2 gap-3">
                            <UiButton label="Sign In" to="/sign-in" size="small" width="w-full"
                                class="border border-gold bg-transparent text-gold hover:bg-gold hover:text-background" />

                            <UiButton label="Subscribe" to="/subscribe" size="small" width="w-full" />
                        </div>

                        <!-- Mobile-only utility links -->
                        <div
                            class="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-ticker text-[13px] text-muted md:hidden">
                            <button type="button" class="transition-colors hover:text-gold">
                                EN
                            </button>

                            <button type="button" class="transition-colors hover:text-gold">
                                AED
                            </button>

                            <NuxtLink to="/advertise" class="transition-colors hover:text-gold">
                                Advertise
                            </NuxtLink>

                            <NuxtLink to="/data-licensing" class="transition-colors hover:text-gold">
                                Data Licensing
                            </NuxtLink>
                        </div>
                    </div>
                </AppContainer>
            </div>
        </div>

        <!-- Metals ticker -->
        <div class="group overflow-hidden border-b border-surface-light bg-surface/35 py-2.5">
            <div class="flex w-max animate-ticker motion-reduce:animate-none group-hover:[animation-play-state:paused]">
                <div v-for="group in 2" :key="group" class="flex shrink-0 items-center" :aria-hidden="group === 2">
                    <div
                        class="mx-7 flex shrink-0 items-center gap-2 rounded-[3px] bg-negative px-3 py-1.5 font-ticker text-[10px] font-semibold text-white">
                        <span class="size-1.5 rounded-full bg-white" />
                        <span>LIVE</span>
                    </div>

                    <div v-for="item in tickerItems" :key="`${group}-${item.label}`" class="flex shrink-0 items-center">
                        <span :class="item.class" class="whitespace-nowrap font-ticker text-xs">
                            {{ item.label }}
                        </span>

                        <span class="mx-10 size-1 rounded-full bg-slate/60" />
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>