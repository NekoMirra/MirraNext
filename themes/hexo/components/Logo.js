import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'

/**
 * 顶部导航洛天依二次元萌系 Logo
 */
const Logo = props => {
  const { siteInfo } = props
  return (
    <SmartLink href='/' passHref legacyBehavior>
      <div className='flex items-center gap-2 cursor-pointer group'>
        <div className='relative w-8 h-8 shrink-0'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src='/tianyi/singing-avatar.webp'
            alt='洛天依'
            className='w-8 h-8 rounded-full border-2 border-[#66CCFF] bg-[#E6F7FF] object-cover shadow-[0_2px_10px_rgba(102,204,255,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6'
          />
          <span className='absolute -bottom-0.5 -right-0.5 text-[10px] leading-none text-[#FF88BA] drop-shadow'>
            ♪
          </span>
        </div>
        <div className='tianyi-logo-text font-bold text-lg py-1 pr-1.5 rounded dark:border-white dark:text-white menu-link transform duration-200 flex items-center gap-1'>
          <span>{siteInfo?.title || siteConfig('TITLE')}</span>
          <span className='text-[11px] px-1.5 py-0.5 rounded-full bg-[#66CCFF]/20 border border-[#66CCFF]/50 text-[#2CA6F0] dark:text-[#8CE0FF] leading-none'>
            66CCFF
          </span>
        </div>
      </div>
    </SmartLink>
  )
}
export default Logo
