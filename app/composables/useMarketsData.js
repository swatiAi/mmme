const marketDefinitions = [
    {
        name: "Steel (HRC)",
        apiField: null,
        unit: "per tonne",
    },
    {
        name: "Aluminum",
        apiField: "lme_aluminum",
        unit: "per tonne",
    },
    {
        name: "Copper",
        apiField: "lme_copper",
        unit: "per tonne",
    },
    {
        name: "Nickel",
        apiField: "lme_nickel",
        unit: "per tonne",
    },
    {
        name: "Zinc",
        apiField: "lme_zinc",
        unit: "per tonne",
    },
    {
        name: "Iron Ore",
        apiField: null,
        unit: "per tonne",
    },
    {
        name: "Gold",
        apiField: "gold",
        unit: "per ounce",
    },
    {
        name: "Rare Earths Idx",
        apiField: null,
        unit: "",
    },
]

function formatAED(value) {
    return new Intl.NumberFormat("en-AE", {
        style: "currency",
        currency: "AED",
        minimumFractionDigits: value < 1000 ? 2 : 0,
        maximumFractionDigits: 2,
    }).format(value)
}

export async function useMarketsData() {
    const { data, status, error } = await useFetch("/api/markets", {
        key: "markets-aed",
        server: true,
        dedupe: "defer",

        default: () => ({
            currency: "AED",
            metals: {},
            timestamps: {},
        }),
    })

    const markets = computed(() => {
        return marketDefinitions.map((market) => {
            if (!market.apiField) {
                return {
                    name: market.name,
                    displayPrice: "—",
                    unit: market.unit,
                    available: false,
                    status: "Provider needed",
                }
            }

            const price = Number(data.value?.metals?.[market.apiField])
            const available = Number.isFinite(price) && price > 0

            return {
                name: market.name,
                price: available ? price : null,
                displayPrice: available ? formatAED(price) : "—",
                unit: market.unit,
                available,
                status: available ? "Latest rate" : "Unavailable",
            }
        })
    })

    const updatedAt = computed(() => {
        return (
            data.value?.timestamps?.metal ||
            data.value?.timestamp ||
            null
        )
    })

    return {
        data,
        markets,
        updatedAt,
        status,
        error,
    }
}