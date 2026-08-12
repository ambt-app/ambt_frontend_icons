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
  <path fill="currentColor" fill-rule="evenodd" d="M11 3a8 8 0 0 1 6.43 12.759 1 1 0 0 1 .21.16l2.829 2.829a1 1 0 1 1-1.414 1.414l-2.828-2.828a1 1 0 0 1-.133-.166A8 8 0 1 1 11 3m0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12" clip-rule="evenodd"/>
  </svg>
</template>
