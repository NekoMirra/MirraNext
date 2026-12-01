import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import { TianyiCrestIcon } from './TianyiIcons'

/**
 * Logo
 * @param {*} props
 * @returns
 */
const Logo = props => {
  const { siteInfo } = props
  return (
    <SmartLink href='/' passHref legacyBehavior>
      <div className='flex items-center gap-2 cursor-pointer group'>
        <TianyiCrestIcon className='w-7 h-7 shrink-0 drop-shadow-[0_2px_10px_rgba(102,204,255,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6' />
        <div className='font-bold text-lg py-1 pr-1.5 rounded dark:border-white dark:text-white menu-link transform duration-200 flex items-center gap-1'>
          <span>{siteInfo?.title || siteConfig('TITLE')}</span>
          <span className='text-xs text-[#66CCFF] opacity-90 font-normal'>♪</span>
        </div>
      </div>
    </SmartLink>
  )
}
export default Logo
