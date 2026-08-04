/** Типы для Vue SFC: пакет не тянет типы бандлера, объявляем сами. */
declare module '*.vue' {
  import type { DefineComponent } from 'vue';

  const component: DefineComponent<object, object, unknown>;
  export default component;
}
