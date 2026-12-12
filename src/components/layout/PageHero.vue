<script setup>
defineProps({
    title: { type: String, default: '' },
    align: { type: String, default: 'left' }, // left | center
})
</script>

<template>
    <section class="bg-hero pb-10 pt-12 md:pt-20">
        <div class="container-page grid items-center gap-10" :class="$slots.aside ? 'lg:grid-cols-[1.15fr_1fr]' : ''">
            <div :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : ''">
                <div v-if="$slots.top" class="mb-6" :class="align === 'center' ? 'flex justify-center' : ''">
                    <slot name="top" />
                </div>
                <h1>
                    <slot name="title">{{ title }}</slot>
                </h1>
                <div v-if="$slots.default" class="mt-5 max-w-xl text-lg text-muted"
                    :class="align === 'center' ? 'mx-auto' : ''">
                    <slot />
                </div>
                <div v-if="$slots.actions" class="mt-8 flex flex-wrap gap-3"
                    :class="align === 'center' ? 'justify-center' : ''">
                    <slot name="actions" />
                </div>
                <div v-if="$slots.extra" class="mt-10">
                    <slot name="extra" />
                </div>
            </div>
            <div v-if="$slots.aside">
                <slot name="aside" />
            </div>
        </div>
    </section>
</template>