// import Image from 'next/image'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { loadExternalResource } from '@/lib/utils'
import { useEffect } from 'react'
import CONFIG from '../config'
import NavButtonGroup from './NavButtonGroup'
import {
  TianyiCornerOrnament,
  TianyiEqualizer,
  TianyiKnotIcon,
  TianyiNoteIcon
} from './TianyiIcons'

let wrapperTop = 0

/**
 * 顶部全屏大图
 * @returns
 */
const Hero = props => {
  const { siteInfo } = props
  const { locale } = useGlobal()
  const scrollToWrapper = () => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    window.scrollTo({ top: wrapperTop - 2 * rem, behavior: 'smooth' })
  }

  const GREETING_WORDS = siteConfig('GREETING_WORDS')
  const GREETING_WORDS_TYPE_SPEED =
    Number(siteConfig('GREETING_WORDS_TYPE_SPEED')) || 200
  const GREETING_WORDS_BACK_SPEED =
    Number(siteConfig('GREETING_WORDS_BACK_SPEED')) || 100
  useEffect(() => {
    let disposed = false
    let typedInstance
    updateHeaderHeight()

    if (document.getElementById('typed')) {
      loadExternalResource('/js/typed.min.js', 'js')
        .then(() => {
          if (!disposed && window.Typed) {
            typedInstance = new window.Typed('#typed', {
              strings: GREETING_WORDS.split(','),
              typeSpeed: GREETING_WORDS_TYPE_SPEED,
              backSpeed: GREETING_WORDS_BACK_SPEED,
              backDelay: 400,
              showCursor: true,
              smartBackspace: true
            })
          }
        })
        .catch(() => { })
    }

    window.addEventListener('resize', updateHeaderHeight)
    return () => {
      disposed = true
      typedInstance?.destroy()
      window.removeEventListener('resize', updateHeaderHeight)
    }
  }, [GREETING_WORDS, GREETING_WORDS_TYPE_SPEED, GREETING_WORDS_BACK_SPEED])

  function updateHeaderHeight() {
    requestAnimationFrame(() => {
      const wrapperElement = document.getElementById('wrapper')
      wrapperTop = wrapperElement?.offsetTop
    })
  }

  return (
    <header
      id='header'
      style={{ zIndex: 1 }}
      className='w-full h-screen relative bg-black overflow-hidden'
    >
      {/* 洛天依首屏四角回纹祥云框与漂浮音符元素 */}
      <div className='tianyi-hero-ornaments pointer-events-none select-none absolute inset-0 z-[8]' aria-hidden='true'>
        <TianyiCornerOrnament position='tl' className='w-12 h-12 !top-20 !left-6 opacity-65 hidden md:block' />
        <TianyiCornerOrnament position='tr' className='w-12 h-12 !top-20 !right-6 opacity-65 hidden md:block' />
        <TianyiCornerOrnament position='bl' className='w-12 h-12 !bottom-20 !left-6 opacity-65 hidden md:block' />
        <TianyiCornerOrnament position='br' className='w-12 h-12 !bottom-20 !right-6 opacity-65 hidden md:block' />
        <span className='tianyi-hero-floater tianyi-floater-1'>♪</span>
        <span className='tianyi-hero-floater tianyi-floater-2'>♫</span>
        <span className='tianyi-hero-floater tianyi-floater-3'>✦</span>
        <span className='tianyi-hero-floater tianyi-floater-4'>♬</span>
        <span className='tianyi-hero-floater tianyi-floater-5'>✧</span>
        <div className='tianyi-hero-floater tianyi-floater-6'>
          <TianyiKnotIcon className='w-7 h-8 opacity-80' />
        </div>
      </div>

      <div className='text-white absolute inset-0 flex flex-col h-full items-center justify-center w-full z-10 px-4 pt-16 pb-16'>
        {/* 洛天依碧玉中国结 × 应援色微光徽标 */}
        <div className='tianyi-hero-badge mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest font-medium'>
          <TianyiKnotIcon className='w-4 h-4 shrink-0' />
          <span>华风夏韵 · 洛水天依 · #66CCFF</span>
          <TianyiEqualizer />
        </div>
        {/* 站点标题 */}
        <div className='tianyi-hero-title font-bold text-4xl md:text-5xl shadow-text text-center'>
          {siteInfo?.title || siteConfig('TITLE')}
        </div>
        {/* 站点欢迎语 */}
        <div className='tianyi-hero-subtitle mt-3 h-12 items-center text-center font-light shadow-text text-lg'>
          <span id='typed' />
        </div>

        {/* 首页导航大按钮 */}
        {siteConfig('HEXO_HOME_NAV_BUTTONS', null, CONFIG) && (
          <NavButtonGroup {...props} />
        )}

        {/* 滚动按钮 */}
        <div
          onClick={scrollToWrapper}
          className='z-10 cursor-pointer w-full text-center py-4 text-3xl absolute bottom-14 text-white [text-shadow:0_0_12px_rgba(102,204,255,0.65)]'
        >
          <div className='opacity-90 animate-bounce text-xs tracking-wider inline-flex items-center gap-1.5'>
            <TianyiNoteIcon className='w-4 h-4' />
            {siteConfig('HEXO_SHOW_START_READING', null, CONFIG) &&
              locale.COMMON.START_READING}
          </div>
          <div>
            <i className='opacity-85 animate-bounce fas fa-angle-down text-[#66CCFF]' />
          </div>
        </div>
      </div>

      {/* 洛水天依动态水波纹分隔层 */}
      <div className='tianyi-waves-wrapper' aria-hidden='true'>
        <svg
          className='tianyi-waves'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 24 150 28'
          preserveAspectRatio='none'
          shapeRendering='auto'>
          <defs>
            <path
              id='tianyi-gentle-wave'
              d='M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z'
            />
          </defs>
          <g className='tianyi-parallax'>
            <use href='#tianyi-gentle-wave' x='48' y='0' className='tianyi-wave-1' />
            <use href='#tianyi-gentle-wave' x='48' y='3' className='tianyi-wave-2' />
            <use href='#tianyi-gentle-wave' x='48' y='5' className='tianyi-wave-3' />
            <use href='#tianyi-gentle-wave' x='48' y='7' className='tianyi-wave-4' />
          </g>
        </svg>
      </div>

      <LazyImage
        priority
        id='header-cover'
        alt={siteInfo?.title}
        src={siteInfo?.pageCover}
        width={1920}
        height={1080}
        className={`header-cover w-full h-screen object-cover object-center ${siteConfig('HEXO_HOME_NAV_BACKGROUND_IMG_FIXED', null, CONFIG) ? 'fixed' : ''}`}
      />
    </header>
  )
}

export default Hero
