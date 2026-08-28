// videoTextureCache.js
import * as THREE from 'three'

const cache = new Map()

export function getVideoTexture(src) {
  if (cache.has(src)) return cache.get(src)

  const video = document.createElement('video')
  Object.assign(video, {
    src,
    muted: true,
    loop: true,
    playsInline: true,
    crossOrigin: 'anonymous',
  })
  video.play().catch(() => {})

  const tex = new THREE.VideoTexture(video)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(src, tex)
  return tex
}