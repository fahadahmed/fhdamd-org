import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { relative, posix, dirname } from 'node:path'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

/**
 * Gives every built module an `import` for the CSS it owns, so a bundler that reads the package
 * only includes the CSS of the components an app actually renders. Together with
 * `"sideEffects": ["**\/*.css"]`, an unused component's module, and its CSS, is dropped.
 */
function injectComponentCss(): Plugin {
  return {
    name: 'threads-inject-component-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue
        const css = [...(chunk.viteMetadata?.importedCss ?? [])]
        if (css.length === 0) continue
        const imports = css
          .map((file) => {
            const rel = posix.relative(posix.dirname(chunk.fileName), file)
            return `import "${rel.startsWith('.') ? rel : `./${rel}`}";`
          })
          .join('\n')
        chunk.code = `${imports}\n${chunk.code}`
      }
    },
  }
}

// ES modules, one per source file, each importing its own CSS. The single-file build in
// vite.lib.config.ts stays for `require` and for `@fhdamd/threads/styles`.
export default defineConfig({
  plugins: [react(), injectComponentCss()],
  build: {
    outDir: 'dist/esm',
    emptyOutDir: true,
    cssCodeSplit: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        // Plain `.css`: a `.module.css` file would be treated as a CSS Module again by the
        // consuming app's bundler (the class names are already hashed) and its rules dropped.
        assetFileNames: (info) => `assets/${(info.names?.[0] ?? info.name ?? 'asset').replace(/\.module\.css$/, '.css')}`,
      },
    },
  },
})
