
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { createHash } from 'node:crypto'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), {
    name: 'cache-offline',
    apply: (_, { command, mode }) => command === 'build' && !['windows', 'android'].includes(mode),
    async writeBundle({ dir }) {
      const files = (await readdir(dir, { recursive: true, withFileTypes: true }))
        .filter(file => file.isFile())
        .map(file => resolve(file.parentPath, file.name).slice(resolve(dir).length + 1).replaceAll('\\', '/'))
        .filter(file => file !== 'sw.js')
        .sort()

      const worker = await readFile(new URL('./service-worker.js', import.meta.url), 'utf8')
      const hash = createHash('sha256').update(worker).update(JSON.stringify(files))
      for (const file of files) {
        hash.update(await readFile(resolve(dir, file)))
      }
      await writeFile(resolve(dir, 'sw.js'), worker
        .replace('"__VERSAO__"', JSON.stringify(hash.digest('hex')))
        .replace('"__ARQUIVOS__"', JSON.stringify(files)))
    },
  }],
  base: ['windows', 'android'].includes(mode) ? './' : '/memory_game_react/',
  server: {
    watch: {
      usePolling: true,
    },
  },
}))
