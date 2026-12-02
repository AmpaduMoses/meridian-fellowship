// Copies the MediaPipe WebAssembly files into public/ so they are served from our own origin.
import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = resolve(root, 'node_modules/@mediapipe/tasks-vision/wasm')
const dest = resolve(root, 'public/mediapipe/wasm')

if (!existsSync(src)) {
  console.warn('copy-mediapipe-wasm: source not found, skipping (' + src + ')')
} else {
  mkdirSync(dest, { recursive: true })
  cpSync(src, dest, { recursive: true })
  console.log('copy-mediapipe-wasm: copied to public/mediapipe/wasm')
}
