// GitHub Pages 直接打开子页时也返回 200，保留 404.html 作为未知路径的 SPA 入口。
import { copyFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const index = join(dist, 'index.html')
for (const route of ['notes', 'research', 'teaching', 'off-the-clock']) {
  const dir = join(dist, route)
  await mkdir(dir, { recursive: true })
  await copyFile(index, join(dir, 'index.html'))
}
await copyFile(index, join(dist, '404.html'))
