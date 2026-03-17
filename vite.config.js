import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'

// ビルド完了後に type="module" を除去 → file:// で開いても動くようにする
function removeScriptModuleType() {
  return {
    name: 'remove-script-module-type',
    apply: 'build',
    closeBundle() {
      const file = resolve(__dirname, 'dist/index.html')
      try {
        let html = readFileSync(file, 'utf8')
        // type="module" を外す（file:// ではES Moduleが動かないため）
        // ※ DOM準備はmain.jsxのDOMContentLoadedで対応済み
        html = html.replace(/<script type="module"([^>]*)>/g, '<script$1>')
        writeFileSync(file, html)
        console.log('[remove-script-module-type] removed type="module" for file:// compatibility')
      } catch (e) {
        console.warn('[remove-script-module-type] could not process dist/index.html:', e.message)
      }
    },
  }
}

// JS・CSS を index.html 1ファイルに全部まとめる
// → dist/index.html をダブルクリックだけで動く
export default defineConfig({
  plugins: [react(), viteSingleFile(), removeScriptModuleType()],
  base: './',
})
