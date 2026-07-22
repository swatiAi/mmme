const ONE_DAY = 60 * 60 * 24

export default defineCachedEventHandler(
    async (event) => {
        const config = useRuntimeConfig(event)
        const apiKey = config.metalsDevApiKey

        if (!apiKey) {
            throw createError({
                statusCode: 500,
                statusMessage: "Metals.Dev API key is missing",
            })
        }

        const response = await $fetch("https://api.metals.dev/v1/latest", {
            query: {
                api_key: apiKey,
                currency: "AED",
            },

            headers: {
                Accept: "application/json",
            },

            timeout: 10000,
        })

        if (response?.status !== "success") {
            throw createError({
                statusCode: 502,
                statusMessage:
                    response?.error_message ||
                    "Metals.Dev returned an unsuccessful response",
            })
        }

        return response
    },
    {
        maxAge: ONE_DAY,
        name: "metals-dev-markets",
        getKey: () => "aed-latest",
    },
)