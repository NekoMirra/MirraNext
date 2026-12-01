import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import CONFIG from '../config'
import { siteConfig } from '@/lib/config'
import NotByAI from '@/components/NotByAI'
import { resolveArticleCopyrightText } from '@/lib/utils/articleCopyright'
import { TianyiCornerOrnament, TianyiSealStamp } from './TianyiIcons'

export default function ArticleCopyright({ post }) {
  const router = useRouter()
  const [path, setPath] = useState(siteConfig('LINK') + router.asPath)
  useEffect(() => {
    setPath(window.location.href)
  })

  const { locale } = useGlobal()
  const copyrightText = resolveArticleCopyrightText({
    post,
    locale,
    mode: siteConfig('HEXO_ARTICLE_COPYRIGHT', null, CONFIG)
  })

  if (!copyrightText) {
    return <></>
  }

  return (
    <section className='dark:text-gray-300 mt-6 mx-1'>
      <div className='tianyi-copyright-card relative overflow-hidden rounded-xl p-5 border border-[#66CCFF]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <TianyiCornerOrnament position='tr' className='w-6 h-6 opacity-55' />
        <ul className='relative z-[1] overflow-x-auto whitespace-nowrap text-sm leading-8 border-l-2 border-[#66CCFF] pl-4 flex-1'>
          <li>
            <strong className='mr-2'>{locale.COMMON.AUTHOR}:</strong>
            <SmartLink href={'/about'} className='hover:underline'>
              {siteConfig('AUTHOR')}
            </SmartLink>
          </li>
          <li>
            <strong className='mr-2'>{locale.COMMON.URL}:</strong>
            <a
              className='whitespace-normal break-words hover:underline'
              href={path}
            >
              {path}
            </a>
          </li>
          <li>
            <strong className='mr-2'>{locale.COMMON.COPYRIGHT}:</strong>
            {copyrightText}
          </li>
          {siteConfig('HEXO_ARTICLE_NOT_BY_AI', false, CONFIG) && (
            <li>
              <NotByAI />
            </li>
          )}
        </ul>
        <div className='relative z-[1] flex flex-col items-center shrink-0 self-end sm:self-center'>
          <TianyiSealStamp className='w-14 h-14 opacity-90' />
          <span className='text-[10px] tracking-widest text-[#2CA6F0] dark:text-[#66CCFF] mt-1'>
            #66CCFF
          </span>
        </div>
      </div>
    </section>
  )
}
