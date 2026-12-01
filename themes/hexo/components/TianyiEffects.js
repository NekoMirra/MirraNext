import { useEffect, useState } from 'react'

const CLICK_SYMBOLS = ['♪', '♫', '✦', '❖', '✧', '♬']
const CLICK_COLORS = ['#66CCFF', '#2CA6F0', '#4ED9C2', '#8BE0FF', '#38C6B0']

/**
 * 洛天依全站交互装饰层：顶部流光音律进度条 + 点击音符星芒粒子
 */
export default function TianyiEffects() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let rafId = null
    const updateProgress = () => {
      rafId = null
      const doc = document.documentElement
      const total = Math.max(1, doc.scrollHeight - window.innerHeight)
      const ratio = Math.min(100, Math.max(0, (window.scrollY / total) * 100))
      setScrollProgress(ratio)
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) return

    const spawnParticles = event => {
      const count = 4
      for (let idx = 0; idx < count; idx++) {
        const el = document.createElement('span')
        const symbol =
          CLICK_SYMBOLS[Math.floor(Math.random() * CLICK_SYMBOLS.length)]
        const color =
          CLICK_COLORS[Math.floor(Math.random() * CLICK_COLORS.length)]
        const dx = (Math.random() - 0.5) * 68
        const dy = -28 - Math.random() * 44
        const rot = (Math.random() - 0.5) * 50

        el.className = 'tianyi-click-particle'
        el.textContent = symbol
        el.style.left = `${event.clientX}px`
        el.style.top = `${event.clientY}px`
        el.style.color = color
        el.style.setProperty('--tx', `${dx.toFixed(1)}px`)
        el.style.setProperty('--ty', `${dy.toFixed(1)}px`)
        el.style.setProperty('--rot', `${rot.toFixed(1)}deg`)
        el.style.fontSize = `${13 + Math.floor(Math.random() * 8)}px`

        document.body.appendChild(el)
        window.setTimeout(() => {
          el.remove()
        }, 820)
      }
    }

    window.addEventListener('pointerdown', spawnParticles, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', spawnParticles)
    }
  }, [])

  return (
    <div className='tianyi-top-progress-track' aria-hidden='true'>
      <div
        className='tianyi-top-progress-bar'
        style={{ width: `${scrollProgress}%` }}>
        {scrollProgress > 2 && <span className='tianyi-progress-note'>♪</span>}
      </div>
    </div>
  )
}
