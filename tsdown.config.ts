import { defineConfig } from 'tsdown';

export default defineConfig({
    // one output file per source module, so dist/ keeps the layout package.json's "exports" point
    // at; unlike plain tsc, relative imports get their .js extensions, so Node can load dist/ too
    entry: ['src/**/*.ts', '!src/**/_*'],
    format: 'esm',
    unbundle: true,
    platform: 'neutral',
    dts: true,
    clean: true,
    // (source maps too: tsconfig's declarationMap turns them on, for the JS as well as the types)
});
