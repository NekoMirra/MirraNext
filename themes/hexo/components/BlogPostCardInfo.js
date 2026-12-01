import NotionIcon from '@/components/NotionIcon'
import NotionPage from '@/components/NotionPage'
import TwikooCommentCount from '@/components/TwikooCommentCount'
import { siteConfig } from '@/lib/config'
import { formatDateFmt } from '@/lib/utils/formatDate'
import SmartLink from '@/components/SmartLink'
import TagItemMini from './TagItemMini'
import {
  TianyiCloudIcon,
  TianyiNoteIcon,
  TianyiStarIcon
} from './TianyiIcons'

/**
 * 博客列表的二次元文字内容区
 */
export const BlogPostCardInfo = ({
  post,
  showPreview,
  showPageCover,
  showSummary
}) => {
  return (
    <article
      className={`relative z-[1] flex flex-col justify-between lg:p-6 p-4 lg:px-7 px-5 ${showPageCover && !showPreview ? 'md:w-7/12 w-full md:max-h-60' : 'w-full'}`}>
      <div>
        <header>
          {/* 顶部萌系分类气泡与评论数 */}
          {post?.category && (
            <div
              className={`flex mb-2 items-center gap-2 ${showPreview ? 'justify-center' : 'justify-start'} flex-wrap`}>
              <SmartLink
                href={`/category/${post.category}`}
                passHref
                className='tianyi-category-pill cursor-pointer font-bold text-xs px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 transition-transform duration-200 hover:scale-105'>
                <TianyiCloudIcon className='w-3.5 h-3 inline-block' />
                <span>{post.category}</span>
              </SmartLink>

              <TwikooCommentCount
                className='text-xs text-[#2CA6F0] dark:text-[#7CD6FF] hover:underline'
                post={post}
              />
            </div>
          )}

          <h2>
            {/* 标题 */}
            <SmartLink
              href={post?.href}
              passHref
              className={`line-clamp-2 replace cursor-pointer text-xl md:text-2xl ${showPreview ? 'text-center' : ''} leading-snug font-extrabold text-[#15324B] dark:text-[#EBF8FF] hover:text-[#2CA6F0] dark:hover:text-[#66CCFF] transition-colors`}>
              {siteConfig('POST_TITLE_ICON') && post.pageIcon ? (
                <NotionIcon icon={post.pageIcon} />
              ) : (
                <TianyiStarIcon className='w-4 h-4 mr-1.5 inline-block align-middle' />
              )}
              <span className='menu-link'>{post.title}</span>
            </SmartLink>
          </h2>
        </header>

        {/* 摘要 */}
        {(!showPreview || showSummary) && !post.results && (
          <main className='line-clamp-2 replace my-2.5 text-gray-600 dark:text-gray-300 text-sm md:text-[15px] leading-relaxed font-normal'>
            {post.summary}
          </main>
        )}

        {/* 搜索结果 */}
        {post.results && (
          <p className='line-clamp-2 mt-3 text-gray-700 dark:text-gray-300 text-sm font-light'>
            {post.results.map((r, index) => (
              <span key={index}>{r}</span>
            ))}
          </p>
        )}

        {/* 预览 */}
        {showPreview && (
          <div className='overflow-ellipsis truncate'>
            <NotionPage post={post} />
          </div>
        )}
      </div>

      <div className='pt-2 border-t border-dashed border-[#66CCFF]/30'>
        {/* 日期、标签与二次元阅读入口 */}
        <div className='text-gray-500 dark:text-gray-400 items-center justify-between flex flex-wrap gap-2'>
          <div className='flex items-center flex-wrap gap-1.5'>
            <SmartLink
              href={`/archive#${formatDateFmt(post?.publishDate, 'yyyy-MM')}`}
              passHref
              className='font-medium menu-link cursor-pointer text-xs leading-4 mr-1 inline-flex items-center text-[#2CA6F0] dark:text-[#7CD6FF]'>
              <TianyiNoteIcon className='w-3.5 h-3.5 mr-1 inline-block' />
              {post?.publishDay || post.lastEditedDay}
            </SmartLink>

            <div className='flex flex-wrap items-center'>
              {post.tagItems?.map(tag => (
                <TagItemMini key={tag.name} tag={tag} />
              ))}
            </div>
          </div>

          <SmartLink
            href={post?.href}
            passHref
            className='tianyi-read-more-pill inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap'>
            <span>戳我阅读</span>
            <span>♪</span>
          </SmartLink>
        </div>
      </div>
    </article>
  )
}
