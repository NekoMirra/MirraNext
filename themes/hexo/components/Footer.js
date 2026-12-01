import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import BeiAnSite from '@/components/BeiAnSite'
import PoweredBy from '@/components/PoweredBy'
import { siteConfig } from '@/lib/config'
import { TianyiCrestIcon, TianyiStaffDivider } from './TianyiIcons'

const Footer = ({ title }) => {
  const d = new Date()
  const currentYear = d.getFullYear()
  const since = siteConfig('SINCE')
  const copyrightDate =
    parseInt(since) < currentYear ? since + '-' + currentYear : currentYear

  return (
    <footer className='tianyi-footer relative z-10 flex-shrink-0 justify-center text-center m-auto w-full leading-6 text-sm px-6 pt-8 pb-7 mt-12'>
      {/* 扒边探头 Q 版洛天依 */}
      <div
        className='pointer-events-none select-none absolute -top-14 left-1/2 -translate-x-1/2 z-20'
        aria-hidden='true'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/tianyi/chibi-peek.webp'
          alt=''
          className='tianyi-chibi-peek w-20 h-20 object-contain drop-shadow-[0_6px_14px_rgba(102,204,255,0.45)]'
        />
      </div>

      <TianyiStaffDivider className='w-full max-w-2xl mx-auto mb-3' />
      <div className='inline-flex items-center justify-center gap-2 mb-2 px-3.5 py-1 rounded-full tianyi-footer-badge text-xs font-bold'>
        <TianyiCrestIcon className='w-4 h-4' />
        <span>华风夏韵 · 洛水天依 · #66CCFF</span>
      </div>
      <div>
        <i className='fas fa-copyright text-[#66CCFF]' /> {`${copyrightDate}`}
        <span>
          <i className='mx-1 animate-pulse fas fa-heart text-[#FF88BA]' />
          <a
            href={siteConfig('LINK')}
            className='underline font-bold hover:text-[#66CCFF] transition-colors'>
            {siteConfig('AUTHOR')}
          </a>
          .<br />
          <BeiAnSite />
          <BeiAnGongAn />
          <span className='hidden busuanzi_container_site_pv'>
            <i className='fas fa-eye' />
            <span className='px-1 busuanzi_value_site_pv'> </span>
          </span>
          <span className='pl-2 hidden busuanzi_container_site_uv'>
            <i className='fas fa-users' />
            <span className='px-1 busuanzi_value_site_uv'> </span>
          </span>
          <h1 className='text-xs pt-3 text-light-400 dark:text-gray-400'>
            {title} {siteConfig('BIO') && <>|</>} {siteConfig('BIO')}
          </h1>
          <PoweredBy className='justify-center' />
        </span>
      </div>
    </footer>
  )
}

export default Footer
