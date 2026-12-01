import { useRouter } from 'next/router'
import Card from './Card'
import SocialButton from './SocialButton'
import MenuGroupCard from './MenuGroupCard'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import {
  TianyiCloudIcon,
  TianyiEqualizer,
  TianyiKnotIcon,
  TianyiNoteIcon,
  TianyiStarIcon
} from './TianyiIcons'

/**
 * 社交信息卡
 * @param {*} props
 * @returns
 */
export function InfoCard(props) {
  const { className, siteInfo } = props
  const router = useRouter()
  return (
    <Card className={className}>
      <div className='flex items-center justify-between text-[11px] tracking-wider text-[#2CA6F0] dark:text-[#66CCFF] opacity-85 pb-1'>
        <span className='inline-flex items-center gap-1'>
          <TianyiCloudIcon className='w-4 h-3' />
          <span>VOCALOID · CN</span>
        </span>
        <span className='inline-flex items-center gap-1 font-mono'>
          <TianyiStarIcon className='w-3 h-3' />
          <span>#66CCFF</span>
        </span>
      </div>
      <div
        className='justify-center items-center flex py-4 dark:text-gray-100 transform duration-200 cursor-pointer'
        onClick={() => {
          void router.push('/')
        }}
      >
        <div className='relative'>
          <div className='tianyi-avatar-ring'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <LazyImage src={siteInfo?.icon} className='rounded-full tianyi-avatar-img' width={116} height={116} alt={siteConfig('AUTHOR')} />
          </div>
          <span className='tianyi-avatar-knot' aria-hidden='true'>
            <TianyiKnotIcon className='w-6 h-7 drop-shadow-[0_2px_8px_rgba(78,217,194,0.6)]' />
          </span>
          <span className='tianyi-avatar-star' aria-hidden='true'>
            <TianyiStarIcon className='w-4 h-4' />
          </span>
        </div>
      </div>
      <div className='font-semibold text-center text-xl pb-2 tianyi-author-name'>{siteConfig('AUTHOR')}</div>
      <div className='text-sm text-center opacity-90 px-2 leading-relaxed'>{siteConfig('BIO')}</div>
      <div className='flex justify-center mt-3 mb-1'>
        <span className='tianyi-profile-pill'>
          <TianyiNoteIcon className='w-3.5 h-3.5 mr-1' />
          <span>华风夏韵 · 洛水天依</span>
          <TianyiEqualizer className='ml-1.5' />
        </span>
      </div>
      <MenuGroupCard {...props} />
      <SocialButton />
    </Card>
  )
}
