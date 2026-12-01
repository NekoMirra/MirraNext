import SmartLink from '@/components/SmartLink'

/**
 * 首页二次元糖果胶囊导航大按钮
 */
const NavButtonGroup = props => {
  const { categoryOptions } = props
  if (!categoryOptions || categoryOptions.length === 0) {
    return <></>
  }

  return (
    <nav
      id='home-nav-button'
      className={
        'w-full z-10 md:mt-8 xl:mt-14 px-5 py-2 mt-6 flex flex-wrap md:max-w-4xl gap-3 md:gap-5 justify-center max-h-72 overflow-auto'
      }>
      {categoryOptions?.map((category, idx) => {
        const icon = idx % 2 === 0 ? '♪' : '✦'
        return (
          <SmartLink
            key={`${category.name}`}
            title={`${category.name}`}
            href={`/category/${category.name}`}
            passHref
            className='tianyi-candy-nav-btn text-center text-white font-bold tracking-wide px-7 h-12 md:h-14 min-w-[10.5rem] justify-center items-center inline-flex gap-2 cursor-pointer rounded-full duration-200'>
            <span className='text-[#66CCFF] text-sm'>{icon}</span>
            <span>{category.name}</span>
          </SmartLink>
        )
      })}
    </nav>
  )
}
export default NavButtonGroup
