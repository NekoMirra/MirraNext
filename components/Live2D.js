/* eslint-disable no-undef */
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isMobile, loadExternalResource } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'

const TIANYI_MODEL_URL =
  'https://cdn.jsdelivr.net/gh/luoyue712/Live2D@main/luotianyi01/model.json'

const TIANYI_QUOTES = [
  '华风夏韵，洛水天依~ 欢迎来到星火银河！',
  '应援色 #66CCFF 已就位，今天也要元气满满哦♪',
  '星火虽微，聚成银河，陪你一起读完这篇文章吧✨',
  '点一下天依可以换一句悄悄话~ 🎵',
  '累了的话，左下角有音乐可以陪你歇一会儿哦♪',
  '千年食谱颂……不对，先好好看博客啦！(๑•̀ㅂ•́)و✧'
]

/**
 * 洛天依 Live2D 看板娘挂件
 * @returns
 */
export default function Live2D() {
  const { theme, switchTheme } = useGlobal()
  const showPet = Boolean(JSON.parse(siteConfig('WIDGET_PET') || 'false'))
  const configuredPetLink = siteConfig('WIDGET_PET_LINK')
  const petLink =
    !configuredPetLink || configuredPetLink.includes('live2d-widget-model-miku')
      ? TIANYI_MODEL_URL
      : configuredPetLink
  const petSwitchTheme =
    String(siteConfig('WIDGET_PET_SWITCH_THEME')).toLowerCase() === 'true'

  const [quoteIndex, setQuoteIndex] = useState(0)
  const [bubbleVisible, setBubbleVisible] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!showPet || isMobile()) {
      return
    }
    let cancelled = false
    loadExternalResource(
      'https://cdn.jsdelivr.net/gh/stevenjoezhang/live2d-widget@latest/live2d.min.js',
      'js'
    )
      .then(() => {
        if (!cancelled && typeof window?.loadlive2d !== 'undefined') {
          try {
            window.loadlive2d('live2d', petLink)
          } catch (error) {
            console.error('读取洛天依 Live2D 模型失败', error)
          }
        }
      })
      .catch(error => {
        console.error('加载 Live2D 运行时失败', error)
      })
    return () => {
      cancelled = true
    }
  }, [theme, showPet, petLink])

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current)
    }
  }, [])

  function showQuoteTemporarily() {
    setBubbleVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setBubbleVisible(false)
    }, 4200)
  }

  function handleClick() {
    setQuoteIndex(prev => (prev + 1) % TIANYI_QUOTES.length)
    showQuoteTemporarily()
    if (petSwitchTheme) {
      switchTheme()
    }
  }

  if (!showPet) {
    return <></>
  }

  return (
    <div
      className='tianyi-live2d-wrap relative flex flex-col items-center select-none'
      onMouseEnter={showQuoteTemporarily}>
      <div
        className={`tianyi-live2d-bubble pointer-events-none transition-all duration-300 ${bubbleVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-2'
          }`}>
        <span className='tianyi-live2d-tag'>洛天依</span>
        <span>{TIANYI_QUOTES[quoteIndex]}</span>
      </div>
      <canvas
        id='live2d'
        width='280'
        height='320'
        onClick={handleClick}
        className='cursor-pointer drop-shadow-[0_10px_22px_rgba(102,204,255,0.28)] transition-transform duration-300 hover:scale-[1.03]'
      />
    </div>
  )
}
