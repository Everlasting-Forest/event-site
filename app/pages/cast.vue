<script setup lang="ts">
const activePage = useActivePage()
activePage.value = 'cast'

const cast = useCast()
const asset = useAsset()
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

// Derive the active cast list reactively from the router instead of reading
// `window.location.search` in `onMounted`. On the statically generated site,
// Nuxt's hydration briefly rewrites the URL to the prerendered (query-less)
// path before restoring it, so `window.location.search` is still empty while
// `onMounted` runs. See nuxt/nuxt#35355 (fixed in Nuxt >= 4.5.0).
// Without the parameter (or while the query is not restored yet) every cast
// member is treated as active.
const route = useRoute()
const activeCast = computed<string[] | null>(() => {
  const active = route.query.active
  if (active == null) {
    return null
  }
  return (Array.isArray(active) ? active.join(',') : active).split(',')
})
</script>

<template>
  <!-- <CastComponent /> -->
  <UPageSection :ui="{ container: 'place-items-center place-content-center' }">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div
        v-for="(item, index) in cast"
        :key="item.name"
      >
        <img
          class="rounded-lg cursor-pointer"
          :src="asset(item.photo)"
          width="240"
          :style="{ filter: `grayscale(${activeCast && !activeCast.includes(item.name) ? 1 : 0})` }"
          @click="openFullCarousel(index)"
        >
      </div>
    </div>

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
