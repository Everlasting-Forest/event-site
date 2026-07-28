<script setup lang="ts">
definePageMeta({
  colorMode: 'dark'
})
</script>

<template>
  <div>
    <UPageHero
      class="bg-[url(/img/banner.webp)] bg-cover h-dvh"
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

    <div
      id="join"
      class="h-dvh flex flex-col gap-4 place-items-center place-content-center"
    >
      <h1 class="text-2xl text-pretty font-semibold text-highlighted mb-4">
        参加方法
      </h1>
      <div class="w-full flex gap-4 place-items-center justify-center">
        <UCard class="w-1/3 text-center" variant="soft">
          <template #header>
            <h1 class="text-brand-200 text-pretty font-semibold">挑戦者</h1>
          </template>
          <p>挑戦者の参加方法</p>
          <p>挑戦者の参加方法</p>
          <p>挑戦者の参加方法</p>
        </UCard>
        <UCard class="w-1/3 text-center" variant="soft">
          <template #header>
            <h1 class="text-brand-200 text-pretty font-semibold">一般</h1>
          </template>
          <p>一般席の参加方法</p>
          <p>一般席の参加方法</p>
          <p>一般席の参加方法</p>
        </UCard>
      </div>
    </div>

    <UPageSection
      id="cast"
      class="h-dvh"
      :ui="{ container: 'place-items-center place-content-center' }"
    >
      <h1 class="text-2xl text-pretty font-semibold text-highlighted">
        キャスト
      </h1>
    </UPageSection>

    <UPageCard
      id="rules"
      spotlight
      :ui="{ container: 'place-items-center place-content-center' }"
    >
      <h1 class="text-2xl text-pretty font-semibold text-highlighted">
        注意事項
      </h1>
      <ul class="list-disc">
        <li>公序良俗に反する行為はしないでください。</li>
        <li>人を選ぶ話題は避けましょう。（性的なもの、暴力的なもの）</li>
        <li>イベント中はcastへのフレンド交換はしないでください。</li>
        <li>ワールドに極端に負荷をかける行為はしないでください。</li>
        <li>イベントの進行を防げるような行為はしないでください。</li>
        <li>アバター容量は40MB以下をお願いいたします。</li>
        <li>動画撮影、録音はご遠慮ください。</li>
      </ul>
      <span>もし希望される場合は事前に申請してください。</span>
    </UPageCard>

    <UPageSection
      id="records"
      :ui="{ container: 'place-items-center place-content-center' }"
    >
      <h1 class="text-2xl text-pretty font-semibold text-highlighted">
        記録
      </h1>
    </UPageSection>
  </div>
</template>
