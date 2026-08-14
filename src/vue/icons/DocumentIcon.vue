<script setup lang="ts">
defineOptions({ inheritAttrs: false });

defineProps<{
  title?: string;
  titleId?: string;
}>();
</script>

<template>
  <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  fill="none"
  viewBox="0 0 24 24"
    :aria-hidden="title ? undefined : true"
    :role="title ? 'img' : undefined"
    :aria-labelledby="titleId"
    v-bind="$attrs"
  >
    <title v-if="title" :id="titleId">{{ title }}</title>
  <rect width="14.5" height="18.5" x="4.75" y="2.75" stroke="currentColor" stroke-width="1.5" rx="1.25"/><rect width="9" height="1.2" x="7.5" y="7" fill="currentColor" rx=".6"/><rect width="9" height="1.2" x="7.5" y="11" fill="currentColor" rx=".6"/><rect width="9" height="1.2" x="7.5" y="15" fill="currentColor" rx=".6"/>
  </svg>
</template>
