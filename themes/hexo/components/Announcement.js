import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'
import {
  TianyiCornerOrnament,
  TianyiEqualizer,
  TianyiKnotIcon
} from './TianyiIcons'

const NotionPage = dynamic(() => import('@/components/NotionPage'))

const Announcement = ({ post, className }) => {
  const { locale } = useGlobal()
  if (post?.blockMap) {
    return (
      <div className={className}>
        <section
          id='announcement-wrapper'
          className='tianyi-card-surface relative overflow-hidden dark:text-gray-300 border dark:border-black rounded-xl lg:p-6 p-4 bg-white dark:bg-hexo-black-gray'>
          <TianyiCornerOrnament position='tr' className='w-6 h-6 opacity-50' />
          <TianyiCornerOrnament position='bl' className='w-6 h-6 opacity-50' />
          <div className='relative z-[1] flex items-center justify-between mb-1 font-medium text-[#15324B] dark:text-[#EBF8FF]'>
            <span className='inline-flex items-center gap-1.5'>
              <TianyiKnotIcon className='w-5 h-5' />
              <span>{post?.title || locale.COMMON.ANNOUNCEMENT}</span>
            </span>
            <TianyiEqualizer />
          </div>
          {post && (
            <div id='announcement-content' className='relative z-[1]'>
              <NotionPage post={post} className='text-center' />
            </div>
          )}
        </section>
      </div>
    )
  } else {
    return <></>
  }
}
export default Announcement
