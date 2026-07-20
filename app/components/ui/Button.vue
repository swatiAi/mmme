<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    default: "",
  },
  href: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "normal",
    validator: (value) => ["small", "normal", "large"].includes(value),
  },
  width: {
    type: String,
    default: "",
  },
  type: {
    type: String,
    default: "button",
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const sizeClasses = {
  small: "min-h-10 px-5 py-2 text-sm",
  normal: "min-h-14 px-9 py-3 text-xl",
  large: "min-h-16 px-12 py-4 text-2xl",
}

const sharedClasses =
  "inline-flex items-center justify-center gap-2 rounded-[5px] bg-[#B19254] font-inter font-semibold leading-none text-[#121826] transition-colors duration-300 hover:bg-[#c2a465] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B19254] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121826] disabled:pointer-events-none disabled:opacity-60"
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="[sharedClasses, sizeClasses[size], width]"
    :aria-disabled="isLoading || disabled"
  >
    <Icon
      v-if="isLoading"
      name="svg-spinners:ring-resize"
      class="size-5 shrink-0"
    />

    <span>{{ label }}</span>
  </NuxtLink>

  <a
    v-else-if="href"
    :href="href"
    :class="[sharedClasses, sizeClasses[size], width]"
    :aria-disabled="isLoading || disabled"
  >
    <Icon
      v-if="isLoading"
      name="svg-spinners:ring-resize"
      class="size-5 shrink-0"
    />

    <span>{{ label }}</span>
  </a>

  <button
    v-else
    :type="type"
    :disabled="isLoading || disabled"
    :class="[sharedClasses, sizeClasses[size], width]"
  >
    <Icon
      v-if="isLoading"
      name="svg-spinners:ring-resize"
      class="size-5 shrink-0"
    />

    <span>{{ label }}</span>
  </button>
</template>