import SmartLink from '@/components/SmartLink'

const TagItemMini = ({ tag, selected = false }) => {
  return (
    <SmartLink
      key={tag}
      href={selected ? '/' : `/tag/${encodeURIComponent(tag.name)}`}
      passHref
      className={`tianyi-tag-pill cursor-pointer inline-flex items-center rounded-full hover:bg-indigo-400 dark:hover:text-white hover:text-white duration-200
        mr-2 py-0.5 px-2 text-xs whitespace-nowrap
        ${selected
          ? 'text-white dark:text-gray-100 bg-[#2CA6F0] dark:bg-[#2CA6F0]'
          : `text-gray-600 hover:shadow-md dark:border-gray-400 notion-${tag.color}_background `}`}>
      <div className='font-light inline-flex items-center gap-1'>
        <span className='text-[#2CA6F0] dark:text-[#66CCFF] text-[10px]'>♪</span>
        <span>{tag.name + (tag.count ? `(${tag.count})` : '')}</span>
      </div>
    </SmartLink>
  )
}

export default TagItemMini
