<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const asset = useAsset()
const activePage = useActivePage()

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
    to: asset('/'),
    value: 'home',
    class: 'mx-2 place-content-center'
  },
  {
    label: '参加方法',
    to: asset('/join'),
    value: 'join',
    class: 'mx-2 place-content-center'
  },
  {
    label: 'キャスト',
    to: asset('/cast'),
    value: 'cast',
    class: 'mx-2 place-content-center'
  },
  {
    label: '注意事項',
    to: asset('/rules'),
    value: 'rules',
    class: 'mx-2 place-content-center'
  },
  {
    label: '記録',
    to: asset('/records'),
    value: 'records',
    class: 'mx-2 place-content-center'
  }
])
</script>

<template>
  <UApp>
    <UHeader mode="slideover">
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
      <UNavigationMenu
        v-model="activePage"
        :items="navItems"
        color="secondary"
      />
      <template #body>
        <UNavigationMenu
          v-model="activePage"
          :items="navItems"
          color="secondary"
          orientation="vertical"
          class="-mx-2.5"
        />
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
