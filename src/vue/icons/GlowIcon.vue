<script setup lang="ts">
import { useId } from 'vue';

defineOptions({ inheritAttrs: false });

defineProps<{
  title?: string;
  titleId?: string;
}>();

const uid = useId().replaceAll(':', '');
</script>

<template>
  <svg
  xmlns="http://www.w3.org/2000/svg"
  width="800"
  height="800"
  fill="none"
  viewBox="0 0 800 800"
    :aria-hidden="title ? undefined : true"
    :role="title ? 'img' : undefined"
    :aria-labelledby="titleId"
    v-bind="$attrs"
  >
    <title v-if="title" :id="titleId">{{ title }}</title>
  <g :filter="`url(#${uid}-glow-icon_svg__a)`"><circle cx="400" cy="400" r="300" :fill="`url(#${uid}-glow-icon_svg__b)`"/></g><defs><radialGradient :id="`${uid}-glow-icon_svg__b`" cx="0" cy="0" r="1" gradientTransform="matrix(600 0 0 600 400 400)" gradientUnits="userSpaceOnUse"><stop stop-color="var(--accent)" stop-opacity=".08"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></radialGradient><filter :id="`${uid}-glow-icon_svg__a`" width="800" height="800" x="0" y="0" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur" stdDeviation="50"/></filter></defs>
  </svg>
</template>
