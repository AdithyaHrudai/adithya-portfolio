import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const { sin, cos, PI } = Math,
  tau = 2 * PI
// Sweep a circular cross-section along a trefoil. A stratified sample of the
// surface supplies the dots, with a sparse outer cloud for depth cues.
function geometry() {
  let seed = 937
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function vertex(t, angle, r) {
    let x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -1.12 * sin(3 * t)
    let u = cos(t) + 4 * cos(2 * t),
      v = -sin(t) + 4 * sin(2 * t),
      w = -3.36 * cos(3 * t)
    let l = Math.hypot(u, v, w)
    u /= l
    v /= l
    w /= l
    const s = Math.hypot(u, v),
      a = v / s,
      b = -u / s
    let f = angle + t * 2 + 0.3 * sin(3 * t)
    let A = r * cos(f),
      B = r * sin(f)
    return [x + a * A - w * b * B, y + b * A + w * a * B, z - s * B]
  }
  let dots = [],
    lines = [],
    dust = []
  for (let j = 0; j < 88; j++) {
    const line = []
    for (let i = 0; i <= 420; i++) {
      let t = (tau * i) / 420,
        a = (tau * j) / 88
      let p = vertex(t, a, 0.695)
      if (j % 2 === 0) line.push(...p)
      if (i === 420) continue
      let r = 0.69 + (rand() - 0.5) * 0.018
      if (rand() < 0.15) r += (rand() - 0.5) * 0.38
      dots.push(
        ...vertex(t + rand() * 0.004, a + rand() * 0.015, r),
        0.4 + rand() ** 2 * 0.94,
        rand(),
      )
    }
    if (line.length) lines.push(new Float32Array(line))
  }
  for (let i = 0; i < 5100; i++) {
    let a = rand() * tau,
      t = rand() * tau
    let r = 0.7 + Math.pow(rand(), 2) * 1.28
    dust.push(...vertex(t, a, r), 0.4 + rand() * 1.15, rand())
  }
  return [new Float32Array(dots), lines, new Float32Array(dust)]
}
export default function Knot({ light }) {
  const canvas = useRef(),
    playing = useRef(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  const time = useRef(0),
    onChange = useRef(() => {})
  const [paused, setPaused] = useState(!playing.current)
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext('2d'),
      [dots, lines, dust] = geometry()
    let width,
      height,
      scale,
      dpr,
      frame,
      last = 0,
      active = false,
      panX = 0,
      panY = 0,
      tx = 0,
      ty = 0
    function draw() {
      const t = time.current
      const rotX = 0.09 + 0.16 * sin(t * 0.3) + panY,
        rotY = -0.16 + 0.14 * sin(t * 0.25) + panX,
        rotZ = -0.31 + 0.24 * sin(0.22 * t)
      let a = cos(rotX),
        b = sin(rotX),
        c = cos(rotY),
        d = sin(rotY),
        e = cos(rotZ),
        f = sin(rotZ)
      let xx = c * e,
        xy = b * d * e - a * f,
        xz = a * d * e + b * f,
        yx = c * f,
        yy = b * d * f + a * e,
        yz = a * d * f - b * e,
        zx = -d,
        zy = b * c,
        zz = a * c
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.translate(width * 0.5, height * 0.495)
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
      let minX = 10,
        maxX = -10,
        minY = 10,
        maxY = -10
      for (let line of lines) {
        for (let i = 0; i < line.length; i += 12) {
          let x = line[i],
            y = line[i + 1],
            z = line[i + 2]
          let X = x * xx + y * xy + z * xz,
            Y = x * yx + y * yy + z * yz
          minX = Math.min(minX, X)
          maxX = Math.max(maxX, X)
          minY = Math.min(minY, Y)
          maxY = Math.max(maxY, Y)
        }
      }
      scale = Math.min(
        (width * 0.84) / (maxX - minX),
        (height * 0.84) / (maxY - minY),
      )
      ctx.translate((-(minX + maxX) * scale) / 2, (-(minY + maxY) * scale) / 2)
      ctx.strokeStyle = light ? '#123b83' : '#498aff'
      ctx.lineWidth = 0.52
      for (let l = 0; l < lines.length; l++) {
        const p = lines[l]
        ctx.beginPath()
        ctx.globalAlpha = 0.255 + 0.075 * cos(l * 0.9 + t * 0.5)
        for (let i = 0; i < p.length; i += 3) {
          let x = p[i],
            y = p[i + 1],
            z = p[i + 2]
          ctx.lineTo(
            (x * xx + y * xy + z * xz) * scale,
            (x * yx + y * yy + z * yz) * scale,
          )
        }
        ctx.stroke()
      }
      function cloud(points, ambient) {
        let tones = light
          ? ['#5474ac', '#1c4ea1', '#1547a6', '#123e84']
          : ['#4074d2', '#5b96ff', '#90c5ff', '#dcf0ff']
        for (let i = 0; i < points.length; i += 5) {
          let x = points[i],
            y = points[i + 1],
            z = points[i + 2],
            n = points[i + 4]
          let X = x * xx + y * xy + z * xz,
            Y = x * yx + y * yy + z * yz,
            Z = x * zx + y * zy + z * zz
          let depth = Math.min(1, Math.max(0, 0.5 + 0.145 * Z))
          let size =
            points[i + 3] *
            (0.73 + depth * 0.48) *
            Math.min(1.22, Math.max(0.72, width / 520))
          let k = Math.min(3, Math.floor(depth * 2.85 + n * 1.15))
          ctx.fillStyle = tones[k]
          ctx.globalAlpha = ambient
            ? (0.09 + 0.48 * n * n) *
              (0.75 + 0.25 * sin(t * 0.95 + x * 6 + y * 3))
            : (0.31 + 0.5 * n) * (0.56 + depth * 0.64)
          ctx.fillRect(X * scale, Y * scale, size, size)
        }
      }
      cloud(dust, true)
      cloud(dots, false)
      ctx.globalAlpha = 1
    }
    function tick(now) {
      if (!active || !playing.current || document.hidden) return
      if (now - last > 32) {
        time.current += Math.min(50, now - last) / 1000
        last = now
        panX += (tx - panX) * 0.07
        panY += (ty - panY) * 0.07
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    function resume() {
      cancelAnimationFrame(frame)
      if (active && playing.current && !document.hidden) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    onChange.current = resume
    const size = new ResizeObserver(() => {
      width = el.clientWidth
      height = el.clientHeight
      dpr = Math.min(2, devicePixelRatio || 1)
      el.width = width * dpr
      el.height = height * dpr
      draw()
    })
    const observer = new IntersectionObserver(([e]) => {
      active = e.isIntersecting
      resume()
    })
    const move = (e) => {
      if (e.pointerType === 'touch') return
      tx = (e.offsetX / width - 0.5) * 0.35
      ty = (e.offsetY / height - 0.5) * 0.31
    }
    const leave = () => {
      tx = ty = 0
    }
    size.observe(el)
    observer.observe(el)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', resume)
    return () => {
      size.disconnect()
      observer.disconnect()
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [light])
  return (
    <div className="scene">
      <canvas
        ref={canvas}
        aria-label="An animated trefoil knot plotted in three dimensions"
        role="img"
      />
      <div className="mathControl">
        <button
          type="button"
          onClick={() => {
            playing.current = !playing.current
            setPaused(!playing.current)
            onChange.current()
          }}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          title={paused ? 'Play animation' : 'Pause animation'}
        >
          {paused ? (
            <Play size={13} fill="currentColor" />
          ) : (
            <Pause size={13} fill="currentColor" />
          )}
        </button>
      </div>
    </div>
  )
}
