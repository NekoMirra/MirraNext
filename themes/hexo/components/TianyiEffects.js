import { useEffect, useRef, useState } from 'react'

const CLICK_SYMBOLS = ['♪', '♫', '✦', '♡', '✧', '♬', '★', '66CCFF']
const CLICK_COLORS = ['#66CCFF', '#2CA6F0', '#FF9EC7', '#4ED9C2', '#8BE0FF']

/**
 * 洛天依二次元全站互动特效层：
 * 1. 全屏轻盈飘落樱花花瓣 + 天依蓝星芒音符 Canvas
 * 2. 顶部霓虹荧光棒阅读进度条（带唱歌天依小头像奔跑指示器）
 * 3. 点击爆裂音符爱心粒子 + 水波纹扩散
 * 4. 浏览器切屏卖萌标题彩蛋
 */
export default function TianyiEffects() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const canvasRef = useRef(null)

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

  // 浏览器标签页卖萌标题切换彩蛋
  useEffect(() => {
    let originalTitle = document.title
    let restoreTimer = null

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (
          !document.title.includes('等你回来') &&
          !document.title.includes('欢迎回来')
        ) {
          originalTitle = document.title
        }
        clearTimeout(restoreTimer)
        document.title = '(つェ⊂) 天依在这里等你回来哦~'
      } else {
        document.title = '(*^▽^*) 欢迎回来！继续听歌看文吧♪'
        clearTimeout(restoreTimer)
        restoreTimer = setTimeout(() => {
          document.title = originalTitle
        }, 2400)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      clearTimeout(restoreTimer)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // 全屏飘落樱花花瓣 + 天依蓝星芒音符 Canvas
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize, { passive: true })

    const count = width < 768 ? 18 : 34
    const makeItem = randomY => {
      const rand = Math.random()
      const kind = rand < 0.56 ? 'petal' : rand < 0.82 ? 'note' : 'star'
      return {
        kind,
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -24 - Math.random() * 60,
        size: kind === 'petal' ? 7 + Math.random() * 6 : 11 + Math.random() * 7,
        vx: -0.45 + Math.random() * 0.9,
        vy: 0.55 + Math.random() * 0.95,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.028,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.35 + Math.random() * 0.65,
        alpha: 0.35 + Math.random() * 0.4,
        color:
          kind === 'petal'
            ? Math.random() < 0.55
              ? '#FFB6D5'
              : '#9CE3FF'
            : kind === 'note'
              ? Math.random() < 0.7
                ? '#66CCFF'
                : '#4ED9C2'
              : '#66CCFF',
        glyph: Math.random() < 0.5 ? '♪' : '♫'
      }
    }

    const items = Array.from({ length: count }, () => makeItem(true))
    let animId = 0

    const drawPetal = p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.moveTo(0, -p.size * 0.6)
      ctx.bezierCurveTo(
        p.size * 0.75,
        -p.size * 0.9,
        p.size * 0.9,
        p.size * 0.45,
        0,
        p.size
      )
      ctx.bezierCurveTo(
        -p.size * 0.9,
        p.size * 0.45,
        -p.size * 0.75,
        -p.size * 0.9,
        0,
        -p.size * 0.6
      )
      ctx.fill()
      ctx.restore()
    }

    const drawStar = p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      const r = p.size * 0.55
      const inner = r * 0.32
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        const a1 = (i * Math.PI) / 2
        const a2 = a1 + Math.PI / 4
        if (i === 0) ctx.moveTo(Math.cos(a1) * r, Math.sin(a1) * r)
        else ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r)
        ctx.lineTo(Math.cos(a2) * inner, Math.sin(a2) * inner)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const drawNote = p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(Math.sin(p.swayPhase) * 0.22)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      ctx.font = `700 ${Math.round(p.size)}px sans-serif`
      ctx.fillText(p.glyph, 0, 0)
      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < items.length; i++) {
        const p = items[i]
        p.swayPhase += 0.02
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp
        p.y += p.vy
        p.angle += p.spin

        if (p.kind === 'petal') drawPetal(p)
        else if (p.kind === 'star') drawStar(p)
        else drawNote(p)

        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          items[i] = makeItem(false)
        }
      }
      animId = window.requestAnimationFrame(tick)
    }

    animId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // 点击音符爱心粒子 + 水波纹扩散
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) return

    const spawnParticles = event => {
      const ripple = document.createElement('span')
      ripple.className = 'tianyi-click-ripple'
      ripple.style.left = `${event.clientX}px`
      ripple.style.top = `${event.clientY}px`
      document.body.appendChild(ripple)
      window.setTimeout(() => ripple.remove(), 620)

      const count = 5
      for (let idx = 0; idx < count; idx++) {
        const el = document.createElement('span')
        const symbol =
          CLICK_SYMBOLS[Math.floor(Math.random() * CLICK_SYMBOLS.length)]
        const color =
          CLICK_COLORS[Math.floor(Math.random() * CLICK_COLORS.length)]
        const dx = (Math.random() - 0.5) * 86
        const dy = -30 - Math.random() * 54
        const rot = (Math.random() - 0.5) * 56

        el.className = 'tianyi-click-particle'
        el.textContent = symbol
        el.style.left = `${event.clientX}px`
        el.style.top = `${event.clientY}px`
        el.style.color = color
        el.style.setProperty('--tx', `${dx.toFixed(1)}px`)
        el.style.setProperty('--ty', `${dy.toFixed(1)}px`)
        el.style.setProperty('--rot', `${rot.toFixed(1)}deg`)
        el.style.fontSize =
          symbol === '66CCFF'
            ? '11px'
            : `${14 + Math.floor(Math.random() * 8)}px`

        document.body.appendChild(el)
        window.setTimeout(() => {
          el.remove()
        }, 860)
      }
    }

    window.addEventListener('pointerdown', spawnParticles, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', spawnParticles)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className='tianyi-falling-canvas'
        aria-hidden='true'
      />
      <div className='tianyi-top-progress-track' aria-hidden='true'>
        <div
          className='tianyi-top-progress-bar'
          style={{ width: `${scrollProgress}%` }}>
          {scrollProgress > 2 && (
            <span className='tianyi-progress-runner'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src='/tianyi/singing-avatar.webp'
                alt=''
                className='w-5 h-5 rounded-full border border-white shadow-sm'
              />
            </span>
          )}
        </div>
      </div>
    </>
  )
}
