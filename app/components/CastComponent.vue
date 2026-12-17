<script setup vapor lang="ts">
import { nextTick, onMounted, useTemplateRef } from 'vue'

const cast = useCast()
const asset = useAsset()
const previewCarousel = useTemplateRef<{ emblaApi?: { reInit: () => void } }>('previewCarousel')
const fullCarousel = useTemplateRef<{ emblaApi?: { reInit: () => void } }>('fullCarousel')

const castOpen = ref(false)
const clickedIndex = ref(0)

// The full carousel is inside the modal and only mounts once it opens, so wait
// for its embla API before driving it.
async function waitForFullCarousel() {
  for (let i = 0; i < 60; i++) {
    await nextTick()
    if (fullCarousel.value?.emblaApi) {
      return
    }
    await new Promise(resolve => setTimeout(resolve, 16))
  }
}

async function openFullCarousel(index: number) {
  clickedIndex.value = index
  castOpen.value = true
  await waitForFullCarousel()
  // embla fires `init` before UCarousel attaches the listeners that track
  // canScrollNext/canScrollPrev, so the arrows start disabled. A reInit syncs
  // them; it preserves the current position (set via :start-index).
  fullCarousel.value?.emblaApi?.reInit()
}

// Same arrow-state fix for the preview carousel on first paint.
onMounted(async () => {
  await nextTick()
  previewCarousel.value?.emblaApi?.reInit()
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
      ref="previewCarousel"
      v-slot="{ item, index }"
      loop
      arrows
      class="w-full"
      :autoplay="{ delay: 2000 }"
      wheel-gestures
      :items="cast"
      :ui="{ item: 'flex justify-center lg:basis-1/3 self-center' }"
    >
      <img
        :src="asset(item.photo)"
        class="rounded-lg cursor-pointer"
        width="320"
        @click="openFullCarousel(index)"
      >
    </UCarousel>

    <UModal
      v-model:open="castOpen"
      fullscreen
      :ui="{ content: 'bg-elevated/70' }"
    >
      <template #content>
        <div class="relative grid h-dvh w-full place-items-center p-4">
          <UButton
            icon="i-lucide-x"
            color="neutral"
            variant="link"
            size="xl"
            class="absolute inset-e-4 top-4 z-20"
            aria-label="Close"
            @click="castOpen = false"
          />
          <UCarousel
            ref="fullCarousel"
            v-slot="{ item }"
            loop
            arrows
            wheel-gestures
            :start-index="clickedIndex"
            :items="cast"
            :ui="{ item: 'flex justify-center basis-full self-center' }"
            class="w-full max-w-5xl relative"
          >
            <div
              class="cast-full"
              :data-comment="[item.description]"
            >
              <img
                :src="asset(item.photo)"
                class="max-h-[85vh] w-auto rounded-lg object-contain"
              >
            </div>
          </UCarousel>
        </div>
      </template>
    </UModal>
  </UPageSection>
</template>
