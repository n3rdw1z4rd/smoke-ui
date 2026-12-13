# @n3rdw1z4rd/smoke-ui (moved)

smoke-ui is now part of [`@n3rdw1z4rd/core`](https://github.com/n3rdw1z4rd/core): see core's README,
"JSX and UI". This package's last version only re-exports core, so code that still imports
`@n3rdw1z4rd/smoke-ui` keeps working while you switch. It shares core's one `Signal` class, so old
and new imports can be mixed.

| Was | Now |
|---|---|
| `Signal` from `@n3rdw1z4rd/smoke-ui` | `Signal` from `@n3rdw1z4rd/core` |
| `computed(fn)` | `Signal.computed(fn)` (a `ComputedSignal`, read-only: `set()` throws) |
| `onCleanup`, `unmount`, `jsx`, `Fragment` | `@n3rdw1z4rd/core/smoke-ui` |
| tsconfig `"jsxImportSource": "@n3rdw1z4rd/smoke-ui"` | `"jsxImportSource": "@n3rdw1z4rd/core"` |
| `smoke()` from `@n3rdw1z4rd/smoke-ui/vite-plugin` | `smoke()` from `@n3rdw1z4rd/core/smoke-ui/vite-plugin` |
| `Observable` (untyped) | `Observable<T>` from `@n3rdw1z4rd/core` (typed; `notify(value, ...)`) |

The untyped `Observable` is still here as it was, since core's is typed. `templates/basic` is left as
it was.
