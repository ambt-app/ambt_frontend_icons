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
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 6.5h10M10 12h10m-10 5.5h10M4 5.2l1.2-.7v4.2m-1.6 5.9c.3-.6.8-.9 1.4-.9.7 0 1.2.4 1.2 1 0 1-2.6 1.7-2.6 3.5h2.7"/>
  </svg>
</template>
