<script setup vapor lang="ts">
const activePage = useActivePage()
activePage.value = 'rules'
</script>

<template>
  <UPageCard
    spotlight
    variant="soft"
    :ui="{ container: 'place-items-center place-content-center' }"
  >
    <h1 class="text-2xl text-pretty font-semibold text-highlighted">
      とある教授からの指示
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
</template>
