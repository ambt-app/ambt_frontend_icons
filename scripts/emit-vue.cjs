const fs = require('node:fs');
const path = require('node:path');
const { injectVueUniqueIds } = require('./inject-unique-ids.cjs');
const { toComponentName, splitSvg, formatVueStaticAttrs } = require('./svg-utils.cjs');

/**
 * Vue SFC с тем же a11y-контрактом, что у React (title / titleId).
 * @param {string} optimizedSvg
 * @param {string} outDir
 * @param {string} sourceFileName
 */
function emitVueIcon(optimizedSvg, outDir, sourceFileName) {
  const componentName = toComponentName(sourceFileName);
  const { attrs, children } = splitSvg(optimizedSvg);

  // a11y и $attrs задаём сами — исходные aria-* с ассета не тащим.
  delete attrs['aria-hidden'];
  delete attrs.role;
  delete attrs['aria-labelledby'];

  const staticAttrs = formatVueStaticAttrs(attrs);
  const indentedChildren = children
    .split('\n')
    .map((line) => (line.length > 0 ? `  ${line}` : line))
    .join('\n');

  const sfc = `<script setup lang="ts">
defineOptions({ inheritAttrs: false });

defineProps<{
  title?: string;
  titleId?: string;
}>();
</script>

<template>
  <svg
${staticAttrs}
    :aria-hidden="title ? undefined : true"
    :role="title ? 'img' : undefined"
    :aria-labelledby="titleId"
    v-bind="$attrs"
  >
    <title v-if="title" :id="titleId">{{ title }}</title>
${indentedChildren}
  </svg>
</template>
`;

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${componentName}.vue`), injectVueUniqueIds(sfc));
  return componentName;
}

module.exports = { emitVueIcon };
