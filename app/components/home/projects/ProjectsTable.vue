<script setup>
defineProps({
    projects: {
        type: Array,
        required: true,
    },
})
</script>

<template>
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
</template>