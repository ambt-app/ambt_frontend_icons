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
  <rect width="17" height="14" x="3.5" y="5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" rx="1.5"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m3.5 16 5-5 4 4 2.5-2.5 5.5 5.5"/><circle cx="15.5" cy="9" r="1.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
  </svg>
</template>
