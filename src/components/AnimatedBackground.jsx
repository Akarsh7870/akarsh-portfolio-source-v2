import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Lightweight canvas particle field + CSS gradient blobs with GSAP scroll parallax.
// No external particle library — kept dependency-free for reliability & speed.
export default function AnimatedBackground() {
  const canvasRef = useRef(null)
  const blob1 = useRef(null)
  const blob2 = useRef(null)
  const blob3 = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let width, height

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const COUNT = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 22000))
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.5 ? '99,102,241' : '34,211,238',
      alpha: Math.random() * 0.5 + 0.15,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue},${p.alpha})`
        ctx.fill()
      })
      animationId = requestAnimationFrame(draw)
    }

    if (!prefersReducedMotion) {
      draw()
    }

    let triggers = []
    if (!prefersReducedMotion) {
      const mk = (el, y) =>
        gsap.to(el, {
          y,
          ease: 'none',
          scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1 },
        })
      if (blob1.current) triggers.push(mk(blob1.current, 260))
      if (blob2.current) triggers.push(mk(blob2.current, -220))
      if (blob3.current) triggers.push(mk(blob3.current, 180))
    }

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      triggers.forEach((t) => t.scrollTrigger && t.scrollTrigger.kill())
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-base-950">
      <div className="absolute inset-0 bg-noise pointer-events-none" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />

      <div ref={blob1} className="absolute -top-40 -left-40 w-[38rem] h-[38rem] bg-accent-blue/25 rounded-full blur-[120px] animate-blob" />
      <div ref={blob2} className="absolute top-1/3 -right-32 w-[34rem] h-[34rem] bg-accent-purple/25 rounded-full blur-[120px] animate-blob-slow" />
      <div ref={blob3} className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] bg-accent-cyan/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '4s' }} />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-base-950/40 to-base-950" />
    </div>
  )
}
