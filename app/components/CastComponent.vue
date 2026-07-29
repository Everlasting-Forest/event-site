<script setup lang="ts">
import { nextTick, onMounted, useTemplateRef } from 'vue'

const cast = useCast()
const asset = useAsset()
const carousel = useTemplateRef<{ emblaApi?: { reInit: () => void } }>('carousel')

// embla emits its `init` event before UCarousel attaches the internal listeners
// that track canScrollNext/canScrollPrev, so the arrows stay disabled until a
// later select/reInit event happens. Force a reInit on mount (listeners are
// attached by then) so the arrow state syncs right away.
onMounted(async () => {
  await nextTick()
  carousel.value?.emblaApi?.reInit()
})
</script>

<template>
  <UPageSection
    id="cast"
    :ui="{ container: 'place-items-center place-content-center' }"
  >
    <h1 class="text-2xl text-pretty font-semibold text-highlighted">
      キャスト
    </h1>
    <UCarousel
      ref="carousel"
      v-slot="{ item }"
      loop
      arrows
      class="w-full bg-brand-600/20 p-8 rounded-lg"
      :autoplay="{ delay: 2000 }"
      wheel-gestures
      :items="cast"
      :ui="{ item: 'flex justify-center basis-1/3' }"
    >
      <img
        :src="asset(item.photo)"
        class="rounded-lg"
        width="320"
      >
    </UCarousel>
    <!-- <div class="grid grid-cols-4 gap-8">
      <div
        v-for="member in cast"
        :key="member.name"
        class="flex flex-col gap-2"
      >
        <img :src="asset(member.photo)">
        <p>{{ member.description }}</p>
      </div>
    </div> -->
  </UPageSection>
</template>
