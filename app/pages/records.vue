<script setup vapor lang="ts">
const activePage = useActivePage()
activePage.value = 'records'
</script>

<template>
  <UPageSection :ui="{ container: 'place-items-center place-content-center' }">
    <h1 class="text-2xl text-pretty font-semibold text-highlighted">
      記録
    </h1>
  </UPageSection>
</template>
