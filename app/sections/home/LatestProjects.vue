<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"
import ProjectsTable from "~/components/home/projects/ProjectsTable.vue"

const projects = [
    {
        name: "Ruwais Green Steel Complex",
        country: "UAE",
        metal: "Steel",
        capex: "$2.10B",
        status: "Active",
        statusClass: "bg-positive/10 text-positive",
        to: "/projects/ruwais-green-steel-complex",
    },
    {
        name: "Duqm Copper Cathode Plant",
        country: "Oman",
        metal: "Copper",
        capex: "$640M",
        status: "Planned",
        statusClass: "bg-gold/15 text-gold",
        to: "/projects/duqm-copper-cathode-plant",
    },
    {
        name: "Ras Al Khair Aluminum Expansion",
        country: "Saudi Arabia",
        metal: "Aluminum",
        capex: "$1.35B",
        status: "Active",
        statusClass: "bg-positive/10 text-positive",
        to: "/projects/ras-al-khair-aluminum-expansion",
    },
    {
        name: "Sokhna Iron Pellet JV",
        country: "Egypt",
        metal: "Iron Ore",
        capex: "$310M",
        status: "JV Signed",
        statusClass: "bg-slate/15 text-muted",
        to: "/projects/sokhna-iron-pellet-jv",
    },
    {
        name: "Jebel Ali Rare Earth Recovery Unit",
        country: "UAE",
        metal: "Rare Earths",
        capex: "$95M",
        status: "Planned",
        statusClass: "bg-gold/15 text-gold",
        to: "/projects/jebel-ali-rare-earth-recovery-unit",
    },
]
</script>

<template>
    <section class="border-b border-surface-light bg-background py-12 lg:py-16">
        <AppContainer>
            <!-- Section heading -->
            <div class="mb-8 flex items-end justify-between gap-6">
                <div>
                    <p class="font-ticker text-[11px] uppercase tracking-[0.2em] text-gold sm:text-[12px]">
                        Projects & Assets
                    </p>

                    <h2
                        class="mt-1 text-[30px] font-semibold leading-tight text-foreground sm:text-[34px] lg:text-[38px]">
                        Latest Deals & Projects
                    </h2>
                </div>

                <NuxtLink to="/projects-and-assets"
                    class="hidden shrink-0 font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:inline-flex">
                    Full project database →
                </NuxtLink>
            </div>

            <ProjectsTable :projects="projects" />

            <!-- Mobile link -->
            <NuxtLink to="/projects-and-assets"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                Full project database →
            </NuxtLink>
        </AppContainer>
    </section>
</template>