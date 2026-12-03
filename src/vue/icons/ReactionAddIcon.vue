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
  <path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M20.5 12.5a8.5 8.5 0 1 1-9-8.98"/><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M8.75 14.5c.75 1.1 1.85 1.75 3.25 1.75s2.5-.65 3.25-1.75"/><circle cx="9" cy="10" r="1.1" fill="currentColor"/><circle cx="15" cy="10" r="1.1" fill="currentColor"/><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M19 2.75v5.5M16.25 5.5h5.5"/>
  </svg>
</template>
