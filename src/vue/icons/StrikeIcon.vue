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
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 12h16m-3.7-4.4C15.7 5.8 14 4.5 12 4.5 9.4 4.5 7.5 6 7.5 7.9c0 1.4.9 2.4 2.7 3.1m-2.6 5.4c.6 1.8 2.3 3.1 4.4 3.1 2.6 0 4.5-1.5 4.5-3.4 0-.6-.1-1.1-.4-1.6"/>
  </svg>
</template>
