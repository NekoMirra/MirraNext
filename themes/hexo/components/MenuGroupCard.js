import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'

const MenuGroupCard = props => {
  const { postCount, categoryOptions, tagOptions } = props
  const { locale } = useGlobal()

  const links = [
    {
      name: locale.COMMON.ARTICLE,
      href: '/archive',
      count: postCount ?? 0,
      tone: 'blue',
      show: siteConfig('HEXO_MENU_ARCHIVE', null, CONFIG)
    },
    {
      name: locale.COMMON.CATEGORY,
      href: '/category',
      count: categoryOptions?.length ?? 0,
      tone: 'pink',
      show: siteConfig('HEXO_MENU_CATEGORY', null, CONFIG)
    },
    {
      name: locale.COMMON.TAGS,
      href: '/tag',
      count: tagOptions?.length ?? 0,
      tone: 'jade',
      show: siteConfig('HEXO_MENU_TAG', null, CONFIG)
    }
  ]

  return (
    <nav
      id='nav'
      className='grid grid-cols-3 gap-2 my-3 dark:text-gray-200 w-full'>
      {links.map(link => {
        if (!link.show) return null
        return (
          <SmartLink
            key={`${link.href}`}
            title={link.href}
            href={link.href}
            target={link?.target}
            className={`tianyi-stat-tile tianyi-stat-${link.tone} py-2 px-1 rounded-xl duration-200 cursor-pointer flex flex-col items-center justify-center`}>
            <div className='text-[11px] opacity-85'>{link.name}</div>
            <div className='text-lg font-extrabold leading-tight mt-0.5'>
              {link.count}
            </div>
          </SmartLink>
        )
      })}
    </nav>
  )
}
export default MenuGroupCard
