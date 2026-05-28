/**
 * Vue Component Type Declarations
 * Allows TypeScript to recognize .vue files as valid modules
 */

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
