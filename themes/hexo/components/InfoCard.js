import { useRouter } from 'next/router'
import Card from './Card'
import SocialButton from './SocialButton'
import MenuGroupCard from './MenuGroupCard'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import { TianyiKnotIcon, TianyiStarIcon } from './TianyiIcons'

/**
 * 洛天依二次元角色档案卡
 */
export function InfoCard(props) {
  const { className, siteInfo } = props
  const router = useRouter()
  return (
    <Card className={`tianyi-info-card !p-0 overflow-visible ${className || ''}`}>
      {/* 卡片顶部扒边探头 Q 版洛天依 */}
      <div
        className='pointer-events-none select-none absolute -top-11 right-4 z-20'
        aria-hidden='true'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/tianyi/chibi-peek.webp'
          alt=''
          className='tianyi-chibi-peek w-16 h-16 object-contain drop-shadow-[0_6px_12px_rgba(102,204,255,0.45)]'
        />
      </div>

      {/* 顶部二次元洛天依蓝天白云横幅 */}
      <div className='relative h-28 w-full rounded-t-[0.95rem] overflow-hidden'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/tianyi/profile-banner.webp'
          alt='洛天依主题横幅'
          className='w-full h-full object-cover object-top'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-[#66CCFF]/15 via-transparent to-white/95 dark:to-[#0d192a]/95' />
        <span className='absolute top-2.5 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider text-white bg-[#66CCFF]/90 border border-white/75 shadow-sm'>
          ♪ 66CCFF · STARLIGHT
        </span>
      </div>

      {/* 跨骑在横幅与正文交界处的二次元光环头像 */}
      <div className='px-4 pb-4 -mt-12 relative z-10'>
        <div
          className='justify-center items-center flex pb-3 dark:text-gray-100 transform duration-200 cursor-pointer'
          onClick={() => {
            void router.push('/')
          }}>
          <div className='tianyi-avatar-ring relative'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <LazyImage
              src={siteInfo?.icon}
              className='rounded-full tianyi-avatar-img'
              width={104}
              height={104}
              alt={siteConfig('AUTHOR')}
            />
            <TianyiKnotIcon className='tianyi-avatar-knot w-7 h-8 pointer-events-none' />
            <TianyiStarIcon className='tianyi-avatar-star w-4 h-4 pointer-events-none' />
          </div>
        </div>

        <div className='font-bold text-center text-xl pb-1 tianyi-author-name'>
          {siteConfig('AUTHOR')}
        </div>
        <div className='text-sm text-center opacity-90 px-2 leading-relaxed'>
          {siteConfig('BIO')}
        </div>

        {/* 二次元属性胶囊标签 */}
        <div className='flex flex-wrap justify-center gap-1.5 mt-3 mb-2'>
          <span className='tianyi-profile-pill'>♪ 天依蓝 #66CCFF</span>
          <span className='tianyi-profile-pill tianyi-pill-pink'>♡ 华风歌姬</span>
          <span className='tianyi-profile-pill tianyi-pill-jade'>✦ 星火银河</span>
        </div>

        <MenuGroupCard {...props} />
        <SocialButton />
      </div>
    </Card>
  )
}
