<script setup vapor lang="ts">
const asset = useAsset()

definePageMeta({
  colorMode: 'dark'
})
</script>

<template>
  <div>
    <UPageHero
      class="bg-contain bg-no-repeat bg-center bg-origin-border h-dvh"
      :style="{ backgroundImage: `url('${asset('/img/banner.webp')}')` }"
    />

    <UPageSection
      :ui="{ container: 'place-items-center place-content-center' }"
    >
      <h1 class="text-2xl text-pretty font-semibold text-highlighted">
        イベント概要
      </h1>
      <UCard variant="soft">
        <div class="grid grid-cols-2 gap-2">
          <div><b class="text-brand-200">開催場所</b></div>
          <div>Everlasting Forest</div>
          <div><b class="text-brand-200">形式</b></div>
          <div>ロールプレイ接客</div>
          <div><b class="text-brand-200">所要時間</b></div>
          <div>1時間（2200-2300）</div>
        </div>
      </UCard>
    </UPageSection>
  </div>
</template>
