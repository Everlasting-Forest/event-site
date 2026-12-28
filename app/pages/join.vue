<script setup vapor lang="ts">
const activePage = useActivePage()
activePage.value = 'join'
</script>

<template>
  <UPageSection :ui="{ container: 'place-items-center place-content-center lg:flex' }">
    <h1 class="text-2xl text-pretty font-semibold text-highlighted">
      参加方法
    </h1>
    <UCard
      class="w-2/3 text-center"
      variant="soft"
    >
      <template #header>
        <h1 class="text-brand-200 text-pretty font-semibold">
          当選枠の入場方法
        </h1>
      </template>
      <ol>
        <li>リポストキャンペーンツイートに参加してください</li>
        <li>当選者にはDMが届きますのでご確認ください</li>
        <li>chiaki_evにフレンド申請をお送りください</li>
        <li>22:00になりましたら、リクエストインバイトをお送りください</li>
      </ol>
    </UCard>
    <UCard
      class="w-2/3 text-center"
      variant="soft"
    >
      <template #header>
        <h1 class="text-brand-200 text-pretty font-semibold">
          一般枠の入場方法
        </h1>
      </template>
      <ol>
        <li>グループ「Everlasting Forest」に参加してください</li>
        <li>22:00になりましたら上記のグループのインスタンスが開かれますのでご参加ください</li>
      </ol>
    </UCard>
  </UPageSection>
</template>
