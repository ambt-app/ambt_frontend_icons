#!/usr/bin/env node
/**
 * Делает id внутри SVG уникальными на инстанс (React/Vue useId).
 * SVGO prefixIds разводит только разные файлы; два MarkIcon на странице иначе
 * делят url(#…) — и display:none у первого ломает градиенты у остальных.
 */

/**
 * @param {string} code SVGR TSX
 * @returns {string}
 */
function injectReactUniqueIds(code) {
  // Статические id="…" в defs; id={titleId} не трогаем.
  if (!/\bid="[^"]+"/.test(code)) {
    return code;
  }

  let next = code
    .replace(
      /import type \{ SVGProps \} from "react";/,
      'import { useId, type SVGProps } from "react";',
    )
    .replace(
      /import type \{ SVGProps \} from 'react';/,
      "import { useId, type SVGProps } from 'react';",
    );

  // `) => <svg` или `) => (\n<svg`
  next = next.replace(
    /(: SVGProps<SVGSVGElement> & SVGRProps\) => )\(?\s*(<svg)/,
    `$1{\n  const uid = useId().replaceAll(":", "");\n  return $2`,
  );

  // Закрыть тело функции перед export default
  next = next.replace(/<\/svg>\);?\nexport default/, '</svg>;\n};\nexport default');
  next = next.replace(/<\/svg>;\nexport default/, '</svg>;\n};\nexport default');

  next = rewriteStaticIdRefs(next);
  return next;
}

/**
 * Переписывает только строковые id="…" / url(#…), не id={titleId}.
 * @param {string} jsx
 * @returns {string}
 */
function rewriteStaticIdRefs(jsx) {
  // Плейсхолдеры `${uid}` / `$1` — строки для генерации TSX, не шаблоны этого файла.
  // biome-ignore lint/suspicious/noTemplateCurlyInString: codegen replacement
  let out = jsx.replace(/\bid="([^"]+)"/g, 'id={`${uid}-$1`}');
  // biome-ignore lint/suspicious/noTemplateCurlyInString: codegen replacement
  out = out.replace(/="url\(#([^"]+)\)"/g, '={`url(#${uid}-$1)`}');
  return out;
}

/**
 * @param {string} sfc Vue SFC
 * @returns {string}
 */
function injectVueUniqueIds(sfc) {
  // Только статические id="…" в разметке ассета, не :id="titleId".
  const ids = [...new Set([...sfc.matchAll(/(?<!:)\bid="([^"]+)"/g)].map((m) => m[1]))];
  if (ids.length === 0) {
    return sfc;
  }

  let out = sfc.replace(
    `<script setup lang="ts">
defineOptions({ inheritAttrs: false });

defineProps<{
  title?: string;
  titleId?: string;
}>();
</script>`,
    `<script setup lang="ts">
import { useId } from 'vue';

defineOptions({ inheritAttrs: false });

defineProps<{
  title?: string;
  titleId?: string;
}>();

const uid = useId().replaceAll(':', '');
</script>`,
  );

  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`(?<!:)\\bid="${esc}"`, 'g'), `:id="\`\${uid}-${id}\`"`);
    out = out.replace(new RegExp(`="url\\(#${esc}\\)"`, 'g'), `="__UID_URL__${id}__"`);
  }

  // biome-ignore lint/suspicious/noTemplateCurlyInString: codegen replacement
  out = out.replace(/\s([\w:-]+)="__UID_URL__([^"]+)__"/g, ' :$1="`url(#${uid}-$2)`"');

  return out;
}

module.exports = { injectReactUniqueIds, injectVueUniqueIds };
