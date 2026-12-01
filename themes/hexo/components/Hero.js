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
import { TIANYI_DANMAKU_ROWS } from './TianyiLyrics'

let wrapperTop = 0

/**
 * 洛天依二次元 LIVE 舞台首屏
 */
const Hero = props => {
  const { siteInfo } = props
  const { locale } = useGlobal()
  const scrollToWrapper = () => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    window.scrollTo({ top: wrapperTop - 2 * rem, behavior: 'smooth' })
  }

  const GREETING_WORDS = siteConfig('GREETING_WORDS').split(',')
  useEffect(() => {
    updateHeaderHeight()

    if (!window.Typed) {
      loadExternalResource(
        'https://cdn.jsdelivr.net/npm/typed.js@2.0.12',
        'js'
      )
        .then(() => {
          if (window.Typed) {
            // eslint-disable-next-line no-new
            new window.Typed('#typed', {
              strings: GREETING_WORDS,
              typeSpeed: 100,
              backSpeed: 50,
              loop: true,
              showCursor: true
            })
          }
        })
        .catch(() => { })
    }

    window.addEventListener('resize', updateHeaderHeight)
    return () => {
      window.removeEventListener('resize', updateHeaderHeight)
    }
  })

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
      className='w-full h-screen relative bg-[#081628] overflow-hidden'>
      {/* 顶部二次元滚动应援弹幕轨道 */}
      <div
        className='tianyi-danmaku-stage pointer-events-none select-none absolute inset-x-0 top-16 z-[7] overflow-hidden space-y-2.5'
        aria-hidden='true'>
        {TIANYI_DANMAKU_ROWS.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className={`tianyi-danmaku-track tianyi-danmaku-row-${rowIdx + 1}`}>
            {[...row, ...row].map((item, idx) => (
              <span
                key={`${rowIdx}-${idx}`}
                className={`tianyi-danmaku-item tianyi-dm-${item.tone}`}>
                {item.text}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* 左侧洛天依高清透明立绘（桌面端展示，与右下角 Live2D 左右呼应） */}
      <div
        className='tianyi-hero-standee-wrap pointer-events-none select-none hidden lg:flex items-end absolute left-4 xl:left-14 bottom-12 z-[9]'
        aria-hidden='true'>
        <div className='tianyi-standee-halo' />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/tianyi/standee.webp'
          alt='洛天依立绘'
          className='tianyi-hero-standee h-[64vh] max-h-[560px] w-auto object-contain'
        />
      </div>

      {/* 四角回纹祥云框与漂浮音符星芒 */}
      <div
        className='tianyi-hero-ornaments pointer-events-none select-none absolute inset-0 z-[8]'
        aria-hidden='true'>
        <TianyiCornerOrnament
          position='tl'
          className='w-12 h-12 !top-20 !left-6 opacity-70 hidden md:block'
        />
        <TianyiCornerOrnament
          position='tr'
          className='w-12 h-12 !top-20 !right-6 opacity-70 hidden md:block'
        />
        <TianyiCornerOrnament
          position='bl'
          className='w-12 h-12 !bottom-20 !left-6 opacity-70 hidden md:block'
        />
        <TianyiCornerOrnament
          position='br'
          className='w-12 h-12 !bottom-20 !right-6 opacity-70 hidden md:block'
        />
        <span className='tianyi-hero-floater tianyi-floater-1'>♪</span>
        <span className='tianyi-hero-floater tianyi-floater-2'>♫</span>
        <span className='tianyi-hero-floater tianyi-floater-3'>✦</span>
        <span className='tianyi-hero-floater tianyi-floater-4'>♬</span>
        <span className='tianyi-hero-floater tianyi-floater-5'>♡</span>
        <div className='tianyi-hero-floater tianyi-floater-6'>
          <TianyiKnotIcon className='w-7 h-8 opacity-85' />
        </div>
      </div>

      <div className='text-white absolute inset-0 flex flex-col h-full items-center justify-center w-full z-10 px-4 pt-16 pb-16'>
        {/* 二次元萌系应援头衔牌（含唱歌天依头像） */}
        <div className='tianyi-hero-badge mb-4 inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1 rounded-full text-xs tracking-widest font-bold'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src='/tianyi/singing-avatar.webp'
            alt=''
            className='w-7 h-7 rounded-full border-2 border-white bg-[#E6F7FF] shadow-sm'
          />
          <span>VOCALOID · 洛水天依 · #66CCFF</span>
          <TianyiEqualizer />
        </div>

        {/* 动漫立体描边站点标题 */}
        <div className='tianyi-hero-title font-bold text-4xl md:text-6xl text-center tracking-wide'>
          {siteInfo?.title || siteConfig('TITLE')}
        </div>

        {/* Galgame 对话条风格打字欢迎语 */}
        <div className='tianyi-galgame-subtitle mt-4 px-5 py-2 rounded-full min-h-[2.6rem] inline-flex items-center gap-2 text-center text-sm md:text-base font-medium'>
          <span className='text-[#66CCFF] font-bold'>♪</span>
          <span id='typed' />
          <span className='text-[#FF9EC7] font-bold'>✦</span>
        </div>

        {/* 首页二次元糖果导航按钮 */}
        {siteConfig('HEXO_HOME_NAV_BUTTONS', null, CONFIG) && (
          <NavButtonGroup {...props} />
        )}

        {/* 下滑开启按钮 */}
        <div
          onClick={scrollToWrapper}
          className='z-10 cursor-pointer w-full text-center py-3 text-2xl absolute bottom-14 text-white'>
          <div className='tianyi-scroll-pill inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider animate-bounce'>
            <TianyiNoteIcon className='w-3.5 h-3.5' />
            <span>
              {siteConfig('HEXO_SHOW_START_READING', null, CONFIG)
                ? locale.COMMON.START_READING
                : '进入二次元星海'}
            </span>
            <i className='fas fa-angle-down text-[#66CCFF]' />
          </div>
        </div>
      </div>

      {/* 天依蓝动态多层星海波浪 */}
      <div className='tianyi-waves-wrap pointer-events-none select-none'>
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
            <use
              href='#tianyi-gentle-wave'
              x='48'
              y='0'
              className='tianyi-wave-1'
            />
            <use
              href='#tianyi-gentle-wave'
              x='48'
              y='3'
              className='tianyi-wave-2'
            />
            <use
              href='#tianyi-gentle-wave'
              x='48'
              y='5'
              className='tianyi-wave-3'
            />
            <use
              href='#tianyi-gentle-wave'
              x='48'
              y='7'
              className='tianyi-wave-4'
            />
          </g>
        </svg>
      </div>

      <LazyImage
        priority
        id='header-cover'
        alt={siteInfo?.title}
        src={siteInfo?.pageCover}
        className={`header-cover w-full h-screen object-cover object-center ${siteConfig('HEXO_HOME_NAV_BACKGROUND_IMG_FIXED', null, CONFIG) ? 'fixed' : ''}`}
      />
    </header>
  )
}

export default Hero
