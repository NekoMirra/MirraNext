/* eslint-disable no-undef */
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isMobile, loadExternalResource } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'

const TIANYI_MODEL_URL =
  'https://cdn.jsdelivr.net/gh/luoyue712/Live2D@main/luotianyi01/model.json'

const TIANYI_QUOTES = [
  '华风夏韵，洛水天依~ 欢迎来到星火银河！(≧▽≦)/',
  '应援色 #66CCFF 已就位，今天也要元气满满哦♪',
  '「蓝色的荧光 为我舞动起」——要不要一起听首歌？',
  '戳我干嘛呀~ 再戳就把小笼包藏起来哦！(๑•̀ㅂ•́)و✧',
  '「至少在这一刻，热爱不问为何」✨ 陪你读完这篇文章吧！',
  '「歌声冲破夜幕响彻在新的天地」——《为了你唱下去》',
  '切走标签页的话，天依可是会想你的哦 (つェ⊂)',
  '累了的话，左下角有音乐可以陪你歇一会儿哦~ 🎵'
]

/**
 * 洛天依 Live2D 右下角固定悬浮二次元看板娘舞台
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
  const [bubbleVisible, setBubbleVisible] = useState(true)
  const [collapsed, setCollapsed] = useState(false)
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
    timerRef.current = setTimeout(() => {
      setBubbleVisible(false)
    }, 5200)
    return () => {
      clearTimeout(timerRef.current)
    }
  }, [])

  function showQuoteTemporarily() {
    setBubbleVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setBubbleVisible(false)
    }, 4800)
  }

  function handleNextQuote() {
    setQuoteIndex(prev => (prev + 1) % TIANYI_QUOTES.length)
    showQuoteTemporarily()
  }

  function handleClick() {
    handleNextQuote()
    if (petSwitchTheme) {
      switchTheme()
    }
  }

  if (!showPet) {
    return <></>
  }

  return (
    <div className='tianyi-live2d-dock hidden lg:flex fixed bottom-3 right-12 z-30 flex-col items-end select-none pointer-events-none'>
      <div
        className={`tianyi-live2d-stage relative flex flex-col items-center transition-all duration-300 ${collapsed
            ? 'opacity-0 scale-75 pointer-events-none h-0 w-0 overflow-hidden'
            : 'opacity-100 scale-100 pointer-events-auto'
          }`}
        onMouseEnter={showQuoteTemporarily}>
        <div
          className={`tianyi-live2d-bubble pointer-events-none transition-all duration-300 ${bubbleVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2'
            }`}>
          <div className='flex items-center gap-1.5 mb-1'>
            <span className='tianyi-live2d-tag'>洛天依 ♪</span>
            <span className='text-[10px] text-[#FF88BA] font-bold'>LIVE</span>
          </div>
          <div>{TIANYI_QUOTES[quoteIndex]}</div>
        </div>
        <canvas
          id='live2d'
          width='220'
          height='260'
          onClick={handleClick}
          className='cursor-pointer drop-shadow-[0_10px_24px_rgba(102,204,255,0.4)] transition-transform duration-300 hover:scale-[1.04]'
        />
        <div className='tianyi-live2d-bar flex items-center gap-2 px-3 py-1 rounded-full text-xs'>
          <span className='tianyi-live2d-dot' />
          <span className='font-bold tracking-wide'>洛天依 · #66CCFF</span>
          <button
            type='button'
            onClick={handleNextQuote}
            title='换一句台词'
            className='tianyi-live2d-btn'
            aria-label='换一句台词'>
            ♪
          </button>
          <button
            type='button'
            onClick={() => setCollapsed(true)}
            title='收起看板娘'
            className='tianyi-live2d-btn'
            aria-label='收起看板娘'>
            −
          </button>
        </div>
      </div>

      {collapsed && (
        <button
          type='button'
          onClick={() => {
            setCollapsed(false)
            showQuoteTemporarily()
          }}
          title='呼出洛天依看板娘'
          className='tianyi-live2d-restore pointer-events-auto flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src='/tianyi/singing-avatar.webp'
            alt='洛天依'
            className='w-7 h-7 rounded-full border-2 border-white bg-[#E6F7FF]'
          />
          <span>呼出天依 ♪</span>
        </button>
      )}
    </div>
  )
}
