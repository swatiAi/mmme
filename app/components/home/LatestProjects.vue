<script setup>
import AppContainer from "~/components/ui/AppContainer.vue"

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
                        Projects &amp; Assets
                    </p>

                    <h2
                        class="mt-1 text-[30px] font-semibold leading-tight text-foreground sm:text-[34px] lg:text-[38px]">
                        Latest Deals &amp; Projects
                    </h2>
                </div>

                <NuxtLink to="/projects-and-assets"
                    class="hidden shrink-0 font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:inline-flex">
                    Full project database →
                </NuxtLink>
            </div>

            <!-- Projects table -->
            <div class="overflow-x-auto">
                <table class="w-full min-w-[900px] border-collapse text-left">
                    <thead>
                        <tr class="border-b border-surface-light">
                            <th scope="col"
                                class="w-[38%] px-3 py-4 font-ticker text-[10px] font-normal uppercase tracking-[0.14em] text-slate sm:text-[11px]">
                                Project
                            </th>

                            <th scope="col"
                                class="w-[17%] px-3 py-4 font-ticker text-[10px] font-normal uppercase tracking-[0.14em] text-slate sm:text-[11px]">
                                Country
                            </th>

                            <th scope="col"
                                class="w-[16%] px-3 py-4 font-ticker text-[10px] font-normal uppercase tracking-[0.14em] text-slate sm:text-[11px]">
                                Metal
                            </th>

                            <th scope="col"
                                class="w-[12%] px-3 py-4 font-ticker text-[10px] font-normal uppercase tracking-[0.14em] text-slate sm:text-[11px]">
                                CAPEX
                            </th>

                            <th scope="col"
                                class="w-[17%] px-3 py-4 font-ticker text-[10px] font-normal uppercase tracking-[0.14em] text-slate sm:text-[11px]">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="project in projects" :key="project.name"
                            class="group border-b border-surface-light transition-colors duration-200 last:border-b-0 hover:bg-surface/30">
                            <td class="px-3 py-5">
                                <NuxtLink :to="project.to"
                                    class="font-body text-[14px] text-foreground transition-colors duration-200 group-hover:text-gold sm:text-[15px]">
                                    {{ project.name }}
                                </NuxtLink>
                            </td>

                            <td class="px-3 py-5 font-body text-[14px] text-foreground sm:text-[15px]">
                                {{ project.country }}
                            </td>

                            <td class="px-3 py-5 font-body text-[14px] text-foreground sm:text-[15px]">
                                {{ project.metal }}
                            </td>

                            <td class="px-3 py-5 font-ticker text-[12px] text-foreground sm:text-[13px]">
                                {{ project.capex }}
                            </td>

                            <td class="px-3 py-5">
                                <span :class="project.statusClass"
                                    class="inline-flex rounded-[2px] px-2.5 py-1.5 font-ticker text-[10px] tracking-wide">
                                    {{ project.status }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <NuxtLink to="/projects-and-assets"
                class="mt-7 inline-flex font-ticker text-[11px] uppercase tracking-[0.12em] text-gold transition-colors hover:text-foreground sm:hidden">
                Full project database →
            </NuxtLink>
        </AppContainer>
    </section>
</template>