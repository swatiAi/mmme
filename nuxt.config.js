import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",

    devtools: {
        enabled: true,
    },

    modules: ["@nuxt/icon"],

    css: ["./app/assets/css/main.css"],

    vite: {
        plugins: [tailwindcss()],
    },

    runtimeConfig: {
        metalsDevApiKey: "",
        supabaseUrl: "",
        supabaseSecretKey: "",
    },

    routeRules: {
        "/api/markets": {
            swr: 86400,
        },
    },

    app: {
        head: {
            htmlAttrs: {
                lang: "en",
                dir: "ltr",
            },

            meta: [
                {
                    name: "viewport",
                    content: "width=device-width, initial-scale=1",
                },
                {
                    name: "theme-color",
                    content: "#121826",
                },
            ],

            link: [
                {
                    rel: "preconnect",
                    href: "https://fonts.googleapis.com",
                },
                {
                    rel: "preconnect",
                    href: "https://fonts.gstatic.com",
                    crossorigin: "",
                },
                {
                    rel: "stylesheet",
                    href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap",
                },
            ],
        },
    },
})