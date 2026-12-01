import React from 'react'

/**
 * 洛天依碧玉中国结 × 音符纹章（用于导航 Logo、页脚）
 */
export function TianyiCrestIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox='0 0 40 40'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      aria-hidden='true'>
      <defs>
        <linearGradient id='tianyiCrestBlue' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stopColor='#66CCFF' />
          <stop offset='100%' stopColor='#1E98E5' />
        </linearGradient>
        <linearGradient id='tianyiCrestJade' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stopColor='#8EF7E6' />
          <stop offset='100%' stopColor='#38C6B0' />
        </linearGradient>
      </defs>
      <rect
        x='3'
        y='3'
        width='34'
        height='34'
        rx='10'
        fill='url(#tianyiCrestBlue)'
      />
      <path
        d='M20 6.5 L33.5 20 L20 33.5 L6.5 20 Z'
        stroke='url(#tianyiCrestJade)'
        strokeWidth='1.6'
        strokeLinejoin='round'
      />
      <path
        d='M16.8 25.5 V14.5 L26.2 12.2 V23.2'
        stroke='#FFFFFF'
        strokeWidth='2.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <ellipse
        cx='14.4'
        cy='26.2'
        rx='2.9'
        ry='2.1'
        transform='rotate(-18 14.4 26.2)'
        fill='#FFFFFF'
      />
      <ellipse
        cx='23.8'
        cy='23.9'
        rx='2.9'
        ry='2.1'
        transform='rotate(-18 23.8 23.9)'
        fill='#FFFFFF'
      />
      <path
        d='M30.2 8.2 L31 10.4 L33.2 11.2 L31 12 L30.2 14.2 L29.4 12 L27.2 11.2 L29.4 10.4 Z'
        fill='#FFFFFF'
      />
    </svg>
  )
}

/**
 * 碧玉如意中国结流苏图标（洛天依标志发饰元素）
 */
export function TianyiKnotIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox='0 0 32 36'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      aria-hidden='true'>
      <path
        d='M16 3 C13.5 3 12 4.6 12 6.4 C12 8.2 13.8 9.2 16 9.2 C18.2 9.2 20 8.2 20 6.4 C20 4.6 18.5 3 16 3 Z'
        stroke='#4ED9C2'
        strokeWidth='1.8'
      />
      <rect
        x='10.5'
        y='10.5'
        width='11'
        height='11'
        rx='2.2'
        transform='rotate(45 16 16)'
        fill='rgba(102, 204, 255, 0.22)'
        stroke='#66CCFF'
        strokeWidth='1.8'
      />
      <rect
        x='13'
        y='13'
        width='6'
        height='6'
        rx='1'
        transform='rotate(45 16 16)'
        stroke='#4ED9C2'
        strokeWidth='1.4'
      />
      <circle cx='6.5' cy='16' r='2.3' stroke='#4ED9C2' strokeWidth='1.6' />
      <circle cx='25.5' cy='16' r='2.3' stroke='#4ED9C2' strokeWidth='1.6' />
      <circle cx='16' cy='25.2' r='2.2' fill='#66CCFF' />
      <path
        d='M16 27.5 V34 M13.4 28.5 L11.5 34 M18.6 28.5 L20.5 34'
        stroke='#4ED9C2'
        strokeWidth='1.5'
        strokeLinecap='round'
      />
    </svg>
  )
}

/**
 * 天依双八分音符星芒图标
 */
export function TianyiNoteIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      aria-hidden='true'>
      <path
        d='M9 17.5 V6.2 L19 4 V15.3'
        stroke='#66CCFF'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M9 10 L19 7.8'
        stroke='#4ED9C2'
        strokeWidth='1.6'
        strokeLinecap='round'
      />
      <ellipse
        cx='6.8'
        cy='18.2'
        rx='2.8'
        ry='2'
        transform='rotate(-18 6.8 18.2)'
        fill='#2CA6F0'
      />
      <ellipse
        cx='16.8'
        cy='16'
        rx='2.8'
        ry='2'
        transform='rotate(-18 16.8 16)'
        fill='#4ED9C2'
      />
      <path
        d='M4.5 3.5 L5.2 5.4 L7.1 6.1 L5.2 6.8 L4.5 8.7 L3.8 6.8 L1.9 6.1 L3.8 5.4 Z'
        fill='#66CCFF'
      />
    </svg>
  )
}

/**
 * 洛水祥云图标
 */
export function TianyiCloudIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox='0 0 28 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      aria-hidden='true'>
      <path
        d='M4.5 14.5 C4.5 11.4 7.5 10 10.2 11.4 C11.4 7.6 16.6 7.6 17.8 11.4 C20.8 10.6 24 12.6 22.8 15.4 C22 17 19.2 17 16.4 17 H7.2 C5 17 4 15.9 4.5 14.5 Z'
        fill='rgba(102, 204, 255, 0.2)'
        stroke='#2CA6F0'
        strokeWidth='1.6'
        strokeLinejoin='round'
      />
      <path
        d='M9.5 14.4 C11.6 13.1 14.8 13.1 17 14.4'
        stroke='#4ED9C2'
        strokeWidth='1.4'
        strokeLinecap='round'
      />
    </svg>
  )
}

/**
 * 天钿四角星芒图标
 */
export function TianyiStarIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      aria-hidden='true'>
      <path
        d='M10 1.5 L12.2 7.8 L18.5 10 L12.2 12.2 L10 18.5 L7.8 12.2 L1.5 10 L7.8 7.8 Z'
        fill='#66CCFF'
      />
      <circle cx='10' cy='10' r='2.1' fill='#E6F7FF' />
    </svg>
  )
}

/**
 * 中式回纹 × 祥云角花装饰（用于 Hero 与文章/侧栏卡片四角）
 */
export function TianyiCornerOrnament({ position = 'tl', className = '' }) {
  const rotateMap = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]'
  }
  const posMap = {
    tl: 'top-2 left-2',
    tr: 'top-2 right-2',
    bl: 'bottom-2 left-2',
    br: 'bottom-2 right-2'
  }
  return (
    <svg
      viewBox='0 0 44 44'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      aria-hidden='true'
      className={`pointer-events-none select-none absolute ${posMap[position]} ${rotateMap[position]} ${className}`}>
      <path
        d='M3 38 V10 C3 6.1 6.1 3 10 3 H38'
        stroke='#66CCFF'
        strokeWidth='1.6'
        strokeLinecap='round'
      />
      <path
        d='M8 28 V12 C8 9.8 9.8 8 12 8 H28'
        stroke='#4ED9C2'
        strokeWidth='1.1'
        strokeLinecap='round'
        opacity='0.8'
      />
      <path
        d='M8 14 H14 V8'
        stroke='#66CCFF'
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle cx='4.5' cy='4.5' r='2' fill='#66CCFF' />
      <circle cx='14' cy='14' r='1.5' fill='#4ED9C2' />
    </svg>
  )
}

/**
 * Vocaloid 声波律动指示条
 */
export function TianyiEqualizer({ className = '' }) {
  return (
    <span
      className={`tianyi-eq inline-flex items-end gap-[2px] h-3 ${className}`}
      aria-hidden='true'>
      <i className='tianyi-eq-bar tianyi-eq-1' />
      <i className='tianyi-eq-bar tianyi-eq-2' />
      <i className='tianyi-eq-bar tianyi-eq-3' />
      <i className='tianyi-eq-bar tianyi-eq-4' />
    </span>
  )
}

/**
 * 五线谱音符 × 碧玉结装饰分隔线（页脚、详情页底部）
 */
export function TianyiStaffDivider({ className = 'w-full max-w-2xl mx-auto' }) {
  return (
    <div
      className={`tianyi-staff-divider flex items-center justify-center gap-3 ${className}`}
      aria-hidden='true'>
      <svg viewBox='0 0 220 26' fill='none' className='flex-1 h-6'>
        <path
          d='M4 8 Q58 2 110 8 T216 8'
          stroke='#66CCFF'
          strokeWidth='1'
          opacity='0.55'
        />
        <path
          d='M4 13 Q58 7 110 13 T216 13'
          stroke='#66CCFF'
          strokeWidth='1'
          opacity='0.4'
        />
        <path
          d='M4 18 Q58 12 110 18 T216 18'
          stroke='#4ED9C2'
          strokeWidth='1'
          opacity='0.45'
        />
        <circle cx='54' cy='13' r='2.4' fill='#66CCFF' opacity='0.8' />
        <path d='M56.4 13 V4.5 L62 3' stroke='#66CCFF' strokeWidth='1.3' />
        <circle cx='158' cy='15' r='2.4' fill='#4ED9C2' opacity='0.85' />
        <path d='M160.4 15 V6.5 L167 5' stroke='#4ED9C2' strokeWidth='1.3' />
      </svg>
      <TianyiKnotIcon className='w-6 h-7 shrink-0 opacity-90' />
      <svg viewBox='0 0 220 26' fill='none' className='flex-1 h-6 scale-x-[-1]'>
        <path
          d='M4 8 Q58 2 110 8 T216 8'
          stroke='#66CCFF'
          strokeWidth='1'
          opacity='0.55'
        />
        <path
          d='M4 13 Q58 7 110 13 T216 13'
          stroke='#66CCFF'
          strokeWidth='1'
          opacity='0.4'
        />
        <path
          d='M4 18 Q58 12 110 18 T216 18'
          stroke='#4ED9C2'
          strokeWidth='1'
          opacity='0.45'
        />
        <circle cx='54' cy='13' r='2.4' fill='#66CCFF' opacity='0.8' />
        <path d='M56.4 13 V4.5 L62 3' stroke='#66CCFF' strokeWidth='1.3' />
        <circle cx='158' cy='15' r='2.4' fill='#4ED9C2' opacity='0.85' />
        <path d='M160.4 15 V6.5 L167 5' stroke='#4ED9C2' strokeWidth='1.3' />
      </svg>
    </div>
  )
}

/**
 * 洛天依中国风天依蓝方印印章（用于文章版权区）
 */
export function TianyiSealStamp({ className = 'w-14 h-14' }) {
  return (
    <svg
      viewBox='0 0 64 64'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      aria-hidden='true'>
      <rect
        x='4'
        y='4'
        width='56'
        height='56'
        rx='8'
        stroke='#2CA6F0'
        strokeWidth='2.4'
        fill='rgba(102, 204, 255, 0.08)'
      />
      <rect
        x='9'
        y='9'
        width='46'
        height='46'
        rx='5'
        stroke='#4ED9C2'
        strokeWidth='1.2'
        strokeDasharray='3 2'
      />
      <text
        x='22'
        y='28'
        textAnchor='middle'
        fill='#2CA6F0'
        fontSize='14'
        fontWeight='700'
        fontFamily='serif'>
        洛
      </text>
      <text
        x='42'
        y='28'
        textAnchor='middle'
        fill='#2CA6F0'
        fontSize='14'
        fontWeight='700'
        fontFamily='serif'>
        天
      </text>
      <text
        x='22'
        y='47'
        textAnchor='middle'
        fill='#38C6B0'
        fontSize='14'
        fontWeight='700'
        fontFamily='serif'>
        水
      </text>
      <text
        x='42'
        y='47'
        textAnchor='middle'
        fill='#2CA6F0'
        fontSize='14'
        fontWeight='700'
        fontFamily='serif'>
        依
      </text>
    </svg>
  )
}
