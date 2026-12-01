import { useRouter } from 'next/router'
import Card from './Card'
import SocialButton from './SocialButton'
import MenuGroupCard from './MenuGroupCard'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'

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
      <div
        className='justify-center items-center flex py-5 dark:text-gray-100 transform duration-200 cursor-pointer'
        onClick={() => {
          void router.push('/')
        }}
      >
        <div className='tianyi-avatar-ring'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <LazyImage src={siteInfo?.icon} className='rounded-full tianyi-avatar-img' width={116} height={116} alt={siteConfig('AUTHOR')} />
        </div>
      </div>
      <div className='font-semibold text-center text-xl pb-2 tianyi-author-name'>{siteConfig('AUTHOR')}</div>
      <div className='text-sm text-center opacity-90 px-2 leading-relaxed'>{siteConfig('BIO')}</div>
      <div className='flex justify-center mt-3 mb-1'>
        <span className='tianyi-profile-pill'>♪ 洛水天依 · #66CCFF</span>
      </div>
      <MenuGroupCard {...props} />
      <SocialButton />
    </Card>
  )
}
