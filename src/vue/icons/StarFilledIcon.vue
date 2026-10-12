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
  <path fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5" d="m12 3.6 2.55 5.2 5.7.83-4.13 4.02.98 5.68-5.1-2.68-5.1 2.68.98-5.68-4.13-4.02 5.7-.83z"/>
  </svg>
</template>
