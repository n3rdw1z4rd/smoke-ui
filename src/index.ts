/**
 * @n3rdw1z4rd/smoke-ui has moved into @n3rdw1z4rd/core. This package only re-exports it, so code
 * that still imports from here keeps working, sharing core's one Signal class. Switch to:
 *
 * - `Signal`, `ComputedSignal`: `@n3rdw1z4rd/core` (`computed(fn)` is `Signal.computed(fn)`)
 * - `jsx`, `jsxs`, `Fragment`, `onCleanup`, `unmount`: `@n3rdw1z4rd/core/smoke-ui`
 * - tsconfig `"jsxImportSource": "@n3rdw1z4rd/core"`, and `smoke()` from `@n3rdw1z4rd/core/smoke-ui/vite-plugin`
 */
import { Signal, type ComputedSignal } from "@n3rdw1z4rd/core";

export { Signal, type ComputedSignal } from "@n3rdw1z4rd/core";
export { jsx, jsxs, Fragment, onCleanup, unmount, type JSX, type ComponentFn } from "@n3rdw1z4rd/core/smoke-ui";
// (kept as it was: core's Observable is typed, Observable<T>; this one takes any arguments)
export { Observable } from "./observable";

/** @deprecated use `Signal.computed(fn)` from `@n3rdw1z4rd/core` */
export function computed<T>(fn: () => T): ComputedSignal<T> {
    return Signal.computed(fn);
}
