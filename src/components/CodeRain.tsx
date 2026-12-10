import { useEffect, useRef } from 'react'

// binary, half-width katakana, the artist's letters and a few geometric marks
const GLYPHS = '01010110ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓVRDANT◇△▽⬡+*'

type CodeRainProps = {
  className?: string
  /** glyph size in CSS px; also the column width */
  size?: number
  /** 0..1, share of columns that are raining at any moment */
  density?: number
  /** frames per second; rain looks right well below 60, and it keeps the page light */
  fps?: number
}

/**
 * Green "digital rain" on a transparent canvas. Each column drops a bright lime head that
 * leaves a fading trail. Trails fade by erasing alpha (destination-out), so whatever sits
 * underneath (photo, gradients) shows through. Runs only while on screen and the tab is visible;
 * with reduced motion it paints a single still frame.
 */
export default function CodeRain({ className = '', size = 16, density = 0.55, fps = 24 }: CodeRainProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let cols = 0
    let rows = 0
    let drops: number[] = []
    let speeds: number[] = []

    const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0]
    const resetDrop = (i: number, scatter: boolean) => {
      // inactive columns wait above the top for a while, so the rain stays sparse and uneven
      const wait = Math.random() > density ? rows * (0.5 + Math.random() * 1.5) : 0
      drops[i] = scatter ? Math.random() * rows : -wait - Math.random() * 8
      speeds[i] = 0.45 + Math.random() * 0.75
    }

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `500 ${size}px "JetBrains Mono", monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      cols = Math.ceil(width / size)
      rows = Math.ceil(height / size)
      drops = []
      speeds = []
      for (let i = 0; i < cols; i++) resetDrop(i, true)
    }

    const step = () => {
      // fade the previous frame toward transparent, leaving trails
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.globalCompositeOperation = 'source-over'

      for (let i = 0; i < cols; i++) {
        const y = Math.floor(drops[i])
        if (y >= 0) {
          const x = i * size + size / 2
          // the glyph just behind the head settles to mid green, the head is bright lime
          ctx.fillStyle = 'rgba(90,156,58,0.9)'
          ctx.fillText(pick(), x, (y - 1) * size)
          ctx.fillStyle = Math.random() > 0.94 ? '#eafbd0' : '#a8e84c'
          ctx.shadowColor = '#70d020'
          ctx.shadowBlur = 8
          ctx.fillText(pick(), x, y * size)
          ctx.shadowBlur = 0
        }
        drops[i] += speeds[i]
        if (drops[i] * size > canvas.height / dpr + size * 4) resetDrop(i, false)
      }
    }

    resize()

    if (reduced) {
      for (let k = 0; k < 40; k++) step()
      return
    }

    let raf = 0
    let last = 0
    let visible = false
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (now - last < 1000 / fps) return
      last = now
      step()
    }
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [size, density, fps])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block ${className}`} />
}
