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
  width="30"
  height="30"
  fill="none"
  viewBox="0 0 30 30"
    :aria-hidden="title ? undefined : true"
    :role="title ? 'img' : undefined"
    :aria-labelledby="titleId"
    v-bind="$attrs"
  >
    <title v-if="title" :id="titleId">{{ title }}</title>
  <g :clip-path="`url(#${uid}-mark-icon_svg__a)`"><rect width="30" height="30" :fill="`url(#${uid}-mark-icon_svg__b)`" rx="7"/><path fill="#fff" d="m15 4.773 10.227 20.454H4.773z"/><path :fill="`url(#${uid}-mark-icon_svg__c)`" d="m11.612 16.204 7.308.897-4.452 6.048z"/><g :filter="`url(#${uid}-mark-icon_svg__d)`"><path stroke="#fff" stroke-opacity=".12" stroke-width=".6" d="m10.899 15.654 8.846 1.086-5.387 7.303z"/></g><g :filter="`url(#${uid}-mark-icon_svg__e)`"><ellipse cx="7.5" cy="3" fill="#fff" fill-opacity=".08" rx="9" ry="7.5"/></g></g><defs><linearGradient :id="`${uid}-mark-icon_svg__b`" x1="15" x2="15" y1="0" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#7B6FFF"/><stop offset=".5" stop-color="var(--accent)"/><stop offset="1" stop-color="#4A3FD9"/></linearGradient><linearGradient :id="`${uid}-mark-icon_svg__c`" x1="15.266" x2="15.266" y1="16.204" y2="23.149" gradientUnits="userSpaceOnUse"><stop stop-color="#8070FF"/><stop offset=".5" stop-color="#695FFF"/><stop offset="1" stop-color="#5045E0"/></linearGradient><filter :id="`${uid}-mark-icon_svg__d`" width="12.265" height="11.755" x="9.226" y="14.094" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur" stdDeviation=".6"/></filter><filter :id="`${uid}-mark-icon_svg__e`" width="36" height="33" x="-10.5" y="-13.5" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur" stdDeviation="4.5"/></filter><clipPath :id="`${uid}-mark-icon_svg__a`"><rect width="30" height="30" fill="#fff" rx="7"/></clipPath></defs>
  </svg>
</template>
