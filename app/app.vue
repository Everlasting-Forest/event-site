<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const asset = useAsset()

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: asset('/favicon.ico') }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Everlasting Forest'

useSeoMeta({
  title,
  ogTitle: title,
  ogImage: asset('/img/logo.webp')
})

const navItems = computed <NavigationMenuItem[]> (() => [
  {
    label: 'ホーム',
    to: '#home',
    class: 'mx-2'
  },
  {
    label: '参加方法',
    to: '#join',
    class: 'mx-2'
  },
  {
    label: 'キャスト',
    to: '#cast',
    class: 'mx-2'
  },
  {
    label: '注意事項',
    to: '#rules',
    class: 'mx-2'
  },
  {
    label: '記録',
    to: '#records',
    class: 'mx-2'
  }
])
</script>

<template>
  <UApp>
    <UHeader>
      <template #title>
        <div class="flex gap-2 place-items-center">
          <img
            :src="asset('/img/logo.webp')"
            width="60"
            height="60"
          >
          <h1 class="font-bold text-xl">
            Everlasting Forest
          </h1>
        </div>
      </template>
      <template #right>
        <UNavigationMenu color="neutral" :items="navItems" />
      </template>
    </UHeader>

    <UMain>
      <div
        class="w-full h-dvh fixed -z-50 bg-cover bg-no-repeat bg-center"
        :style="{ backgroundImage: `url('${asset('/img/bg.svg')}')` }"
      />
      <NuxtPage />
    </UMain>

    <USeparator />

    <UFooter>
      <template #left>
        <p class="text-sm text-muted">
          Everlasting Forest • © {{ new Date().getFullYear() }}
        </p>
      </template>
    </UFooter>
  </UApp>
</template>
