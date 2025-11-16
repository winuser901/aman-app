import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const standaloneDir = join(projectRoot, '.next', 'standalone')
const nestedNextDir = join(standaloneDir, '.next')

const copyTargets = [
  {
    src: join(projectRoot, '.next', 'static'),
    dest: join(nestedNextDir, 'static'),
    skipMessage: 'Skipping static assets copy because the source was not found.'
  },
  {
    src: join(projectRoot, 'public'),
    dest: join(standaloneDir, 'public'),
    skipMessage: 'Skipping public assets copy because the source was not found.'
  }
]

function ensureDir(path) {
  mkdirSync(path, { recursive: true })
}

for (const { src, dest, skipMessage } of copyTargets) {
  if (!existsSync(src)) {
    console.warn(skipMessage)
    continue
  }

  ensureDir(dirname(dest))
  cpSync(src, dest, { recursive: true, force: true })
  console.log(`Copied ${src} -> ${dest}`)
}
