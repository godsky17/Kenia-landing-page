<template>
  <div class="relative mx-auto w-full max-w-sm">
    <div class="relative aspect-[4/5] max-h-[30rem] overflow-hidden rounded-3xl bg-brand shadow-card">
      <img
        v-if="src && !failed"
        :src="src"
        :alt="alt"
        decoding="async"
        class="absolute inset-0 size-full object-cover"
        @error="failed = true"
      />
      <div v-if="name" class="absolute inset-x-4 bottom-4 rounded-xl bg-primary p-4 text-white">
        <p class="font-display font-bold">{{ name }}</p>
        <p class="eyebrow text-[10px] text-gold">{{ role }}</p>
      </div>
    </div>
    <div
      v-if="badgeTitle"
      class="absolute -top-3 left-4 flex items-center gap-3 rounded-xl bg-white px-3 py-2 shadow-card"
    >
      <IconBadge :icon="TrendingUp" tone="red" size="sm" />
      <div>
        <p class="eyebrow text-[9px] text-primary">{{ badgeTitle }}</p>
        <p class="text-sm font-semibold">{{ badgeText }}</p>
      </div>
    </div>
  </div>
</template>