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
  <rect width="17.5" height="15.5" x="3.25" y="4.25" stroke="currentColor" stroke-width="1.5" rx="1.75"/><path stroke="currentColor" stroke-width="1.5" d="M9 4.25v15.5m6-15.5v15.5"/>
  </svg>
</template>
