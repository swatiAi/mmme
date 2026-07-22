import { createClient } from "@supabase/supabase-js"

const metals = [
    {
        symbol: "aluminum",
        name: "Aluminum",
        apiField: "lme_aluminum",
        unit: "tonne",
    },
    {
        symbol: "copper",
        name: "Copper",
        apiField: "lme_copper",
        unit: "tonne",
    },
    {
        symbol: "nickel",
        name: "Nickel",
        apiField: "lme_nickel",
        unit: "tonne",
    },
    {
        symbol: "zinc",
        name: "Zinc",
        apiField: "lme_zinc",
        unit: "tonne",
    },
    {
        symbol: "gold",
        name: "Gold",
        apiField: "gold",
        unit: "troy_ounce",
    },
]

function requireEnvironmentVariable(name) {
    const value = process.env[name]

    if (!value) {
        throw new Error(`Missing environment variable: ${name}`)
    }

    return value
}

function getDubaiDate(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dubai",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(date)

    const values = Object.fromEntries(
        parts.map((part) => [part.type, part.value]),
    )

    return `${values.year}-${values.month}-${values.day}`
}

async function fetchMetalPrices(apiKey) {
    const url = new URL("https://api.metals.dev/v1/latest")

    url.searchParams.set("api_key", apiKey)
    url.searchParams.set("currency", "AED")

    const response = await fetch(url, {
        headers: {
            Accept: "application/json",
        },
    })

    const result = await response.json()

    if (!response.ok || result?.status !== "success") {
        throw new Error(
            result?.error_message ||
            `Metals.Dev request failed with HTTP ${response.status}`,
        )
    }

    if (!result.metals) {
        throw new Error("Metals.Dev response does not contain metals")
    }

    return result
}

function createHistoryRows(result) {
    const recordedDate = getDubaiDate()

    return metals.flatMap((metal) => {
        const price = Number(result.metals[metal.apiField])

        if (!Number.isFinite(price) || price <= 0) {
            console.warn(
                `Skipping ${metal.symbol}: invalid price from ${metal.apiField}`,
            )

            return []
        }

        return [
            {
                symbol: metal.symbol,
                name: metal.name,
                price,
                currency: "AED",
                unit: metal.unit,
                source: "metals.dev",
                recorded_at:
                    result.timestamps?.metal ||
                    result.timestamp ||
                    new Date().toISOString(),
                recorded_date: recordedDate,
            },
        ]
    })
}

export default async () => {
    const metalsApiKey = requireEnvironmentVariable(
        "NUXT_METALS_DEV_API_KEY",
    )

    const supabaseUrl = requireEnvironmentVariable(
        "NUXT_SUPABASE_URL",
    )

    const supabaseSecretKey = requireEnvironmentVariable(
        "NUXT_SUPABASE_SECRET_KEY",
    )

    const supabase = createClient(
        supabaseUrl,
        supabaseSecretKey,
        {
            auth: {
                persistSession: false,
                autoRefreshToken: false,
                detectSessionInUrl: false,
            },
        },
    )

    console.log("Starting daily market price collection")

    const result = await fetchMetalPrices(metalsApiKey)
    const rows = createHistoryRows(result)

    if (rows.length === 0) {
        throw new Error("No valid market prices were returned")
    }

    const { error } = await supabase
        .from("market_price_history")
        .upsert(rows, {
            onConflict: "symbol,recorded_date,currency",
            ignoreDuplicates: false,
        })

    if (error) {
        throw new Error(`Supabase upsert failed: ${error.message}`)
    }

    console.log(
        `Saved ${rows.length} AED market prices for ${getDubaiDate()}`,
    )
}

export const config = {
    schedule: "0 18 * * *",
}