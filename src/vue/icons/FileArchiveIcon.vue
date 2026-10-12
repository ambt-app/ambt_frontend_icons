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
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 3h8l4 4v14H6zm8 0v4h4m-6.5-2v1.5m1 1V9m-1 1v1.5"/><rect width="3" height="4" x="10.5" y="13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" rx=".8"/>
  </svg>
</template>
