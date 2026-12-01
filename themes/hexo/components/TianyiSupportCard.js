import { useEffect, useState } from 'react'
import Card from './Card'
import { TIANYI_LYRICS } from './TianyiLyrics'
import { TianyiEqualizer, TianyiNoteIcon } from './TianyiIcons'

const CHEER_MESSAGES = [
  '天依蓝荧光棒亮起来啦！✨',
  '收到你的应援力 +1 ♪',
  '66CCFF 永不褪色！！',
  '歌声直达心底啦 (≧▽≦)/',
  '华风夏韵，洛水天依！✦'
]

/**
 * 侧边栏二次元洛天依「今日歌词签 × 荧光棒打Call」应援卡
 */
export default function TianyiSupportCard() {
  const [lyricIndex, setLyricIndex] = useState(0)
  const [cheerCount, setCheerCount] = useState(66)
  const [cheerTip, setCheerTip] = useState('')
  const [bursting, setBursting] = useState(false)

  useEffect(() => {
    const daySeed = new Date().getDate() % TIANYI_LYRICS.length
    setLyricIndex(daySeed)
    try {
      const saved = window.localStorage.getItem('tianyi_cheer_count')
      if (saved) {
        const parsed = parseInt(saved, 10)
        if (!Number.isNaN(parsed) && parsed > 0) {
          setCheerCount(parsed)
        }
      }
    } catch (_) {
      // 忽略无痕模式存储限制
    }
  }, [])

  const currentLyric = TIANYI_LYRICS[lyricIndex] || TIANYI_LYRICS[0]

  function handleNextLyric() {
    setLyricIndex(prev => (prev + 1) % TIANYI_LYRICS.length)
  }

  function handleCheer() {
    const next = cheerCount + 1
    setCheerCount(next)
    setCheerTip(CHEER_MESSAGES[next % CHEER_MESSAGES.length])
    setBursting(true)
    try {
      window.localStorage.setItem('tianyi_cheer_count', String(next))
    } catch (_) {
      // 忽略存储限制
    }
    window.setTimeout(() => setBursting(false), 450)
  }

  return (
    <Card className='tianyi-support-card !p-0 overflow-hidden'>
      {/* 洛天依舞台插画头图 */}
      <div className='relative h-28 w-full overflow-hidden'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/tianyi/stage-banner.webp'
          alt='洛天依舞台应援'
          className='w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-[#0b1f38]/80 via-[#0b1f38]/20 to-transparent' />
        <div className='absolute top-2 left-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white bg-[#66CCFF]/90 border border-white/70 shadow-sm'>
          <span>♪</span>
          <span>天依歌词签</span>
        </div>
        <div className='absolute bottom-2 left-3 right-3 flex items-center justify-between text-white'>
          <span className='text-xs font-bold tracking-wide drop-shadow'>
            VOCALOID · 洛天依
          </span>
          <TianyiEqualizer />
        </div>
      </div>

      {/* 真实经典歌词展示区 */}
      <div className='p-4 space-y-3'>
        <div className='tianyi-lyric-box rounded-xl p-3 text-sm leading-relaxed relative'>
          <div className='flex items-start gap-1.5'>
            <TianyiNoteIcon className='w-4 h-4 shrink-0 mt-0.5' />
            <p className='text-[#15324B] dark:text-[#EBF8FF] font-medium'>
              「{currentLyric.line}」
            </p>
          </div>
          <div className='mt-2 text-right text-[11px] text-[#2CA6F0] dark:text-[#7CD6FF]'>
            —— {currentLyric.author}《{currentLyric.song}》
          </div>
        </div>

        {/* 互动操作按钮：换一签 + 举起天依蓝荧光棒 */}
        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={handleNextLyric}
            className='tianyi-anime-btn-ghost flex-1 py-1.5 px-2.5 rounded-full text-xs font-bold cursor-pointer'>
            换一签 ♪
          </button>
          <button
            type='button'
            onClick={handleCheer}
            className={`tianyi-anime-btn-primary flex-1 py-1.5 px-2.5 rounded-full text-xs font-bold cursor-pointer ${
              bursting ? 'scale-105' : ''
            }`}>
            打Call ✨ {cheerCount}
          </button>
        </div>

        {cheerTip && (
          <div className='text-center text-[11px] font-medium text-[#2CA6F0] dark:text-[#8CE0FF] animate-pulse'>
            {cheerTip}
          </div>
        )}
      </div>
    </Card>
  )
}
