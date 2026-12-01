import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'
import { BlogPostCardInfo } from './BlogPostCardInfo'
import { TianyiCornerOrnament } from './TianyiIcons'

const BlogPostCard = ({ index, post, showSummary, siteInfo }) => {
  const showPreview =
    siteConfig('HEXO_POST_LIST_PREVIEW', null, CONFIG) && post.blockMap
  if (
    post &&
    !post.pageCoverThumbnail &&
    siteConfig('HEXO_POST_LIST_COVER_DEFAULT', null, CONFIG)
  ) {
    post.pageCoverThumbnail = siteInfo?.pageCover
  }
  const showPageCover =
    siteConfig('HEXO_POST_LIST_COVER', null, CONFIG) &&
    post?.pageCoverThumbnail &&
    !showPreview
  const volLabel =
    index === 0
      ? '✨ PICK UP ♪'
      : `♪ VOL.${String(index + 1).padStart(2, '0')}`

  return (
    <div
      className={`relative ${siteConfig('HEXO_POST_LIST_COVER_HOVER_ENLARGE', null, CONFIG) ? ' hover:scale-105 transition-all duration-200' : ''}`}>
      {/* 第一篇文章卡片顶部扒边探头 Q 版洛天依 */}
      {index === 0 && (
        <div
          className='pointer-events-none select-none absolute -top-11 left-6 z-20 hidden sm:block'
          aria-hidden='true'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src='/tianyi/chibi-peek.webp'
            alt=''
            className='tianyi-chibi-peek w-16 h-16 object-contain drop-shadow-[0_6px_12px_rgba(102,204,255,0.45)]'
          />
        </div>
      )}

      <div
        key={post.id}
        id='blog-post-card'
        className={`group tianyi-post-card relative md:h-60 w-full flex justify-between md:flex-row flex-col-reverse shadow-sm ${siteConfig('HEXO_POST_LIST_IMG_CROSSOVER', null, CONFIG) && index % 2 === 1 ? 'md:flex-row-reverse' : ''}
                    overflow-hidden rounded-2xl bg-white dark:bg-hexo-black-gray`}>
        <TianyiCornerOrnament
          position='tl'
          className='w-7 h-7 opacity-55 z-10'
        />
        <TianyiCornerOrnament
          position='br'
          className='w-7 h-7 opacity-55 z-10'
        />

        {/* 文字内容 */}
        <BlogPostCardInfo
          index={index}
          post={post}
          showPageCover={showPageCover}
          showPreview={showPreview}
          showSummary={showSummary}
        />

        {/* 漫画分镜封面图 */}
        {showPageCover && (
          <div className='md:w-5/12 relative overflow-hidden'>
            <SmartLink href={post?.href}>
              <>
                <LazyImage
                  priority={index === 0 || index === 1}
                  alt={post?.title}
                  src={post?.pageCoverThumbnail}
                  className='h-56 md:h-60 w-full object-cover object-center group-hover:scale-110 duration-500'
                />
                <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f38]/40 via-transparent to-transparent' />
                <span
                  className={`pointer-events-none absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider text-white border border-white/80 shadow-md ${index === 0
                      ? 'bg-gradient-to-r from-[#FF88BA] to-[#66CCFF]'
                      : 'bg-[#2CA6F0]/90'
                    }`}>
                  {volLabel}
                </span>
              </>
            </SmartLink>
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogPostCard
