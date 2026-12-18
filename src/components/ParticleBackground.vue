<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let raf = 0
let cleanup: (() => void) | undefined

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const colors = ['255,138,61', '190,90,240', '245,180,50']
  const mouse = { x: -9999, y: -9999 }
  let w = 0
  let h = 0
  type P = { x: number; y: number; vx: number; vy: number; r: number; c: string }
  let points: P[] = []

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = el.clientWidth
    h = el.clientHeight
    el.width = w * dpr
    el.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = Math.min(90, Math.max(40, Math.floor((w * h) / 16000)))
    points = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      r: 1.4 + Math.random() * 2.2,
      c: colors[i % colors.length],
    }))
  }
  const move = (e: MouseEvent) => {
    mouse.x = e.clientX
    mouse.y = e.clientY
  }
  const leave = () => {
    mouse.x = -9999
    mouse.y = -9999
  }
  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    const dark = document.documentElement.classList.contains('dark')
    for (const p of points) {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > w) p.vx *= -1
      if (p.y < 0 || p.y > h) p.vy *= -1
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${p.c},${dark ? 0.75 : 0.65})`
      ctx.fill()
    }
    const link = (a: { x: number; y: number }, b: P, max: number) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d >= max) return
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.strokeStyle = `rgba(${b.c},${(1 - d / max) * (dark ? 0.4 : 0.35)})`
      ctx.lineWidth = 1
      ctx.stroke()
    }
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) link(points[i], points[j], 130)
      link(mouse, points[i], 180)
    }
    if (!reduced) raf = window.requestAnimationFrame(draw)
  }
  resize()
  draw()
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', move)
  document.documentElement.addEventListener('pointerleave', leave)
  cleanup = () => {
    window.cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', move)
    document.documentElement.removeEventListener('pointerleave', leave)
  }
})
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <canvas ref="canvas" class="particle-bg" aria-hidden="true" />
</template>
