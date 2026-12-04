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
          挑戦者
        </h1>
      </template>
      <p>挑戦者の参加方法</p>
      <p>挑戦者の参加方法</p>
      <p>挑戦者の参加方法</p>
    </UCard>
    <UCard
      class="w-2/3 text-center"
      variant="soft"
    >
      <template #header>
        <h1 class="text-brand-200 text-pretty font-semibold">
          一般
        </h1>
      </template>
      <p>一般席の参加方法</p>
      <p>一般席の参加方法</p>
      <p>一般席の参加方法</p>
    </UCard>
  </UPageSection>
</template>
