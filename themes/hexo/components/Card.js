import { TianyiCornerOrnament } from './TianyiIcons'

const Card = ({ children, headerSlot, className }) => {
  return (
    <div className={className}>
      <>{headerSlot}</>
      <section className='card tianyi-card-surface relative overflow-hidden shadow-md hover:shadow-md dark:text-gray-300 border dark:border-black rounded-xl lg:p-6 p-4 bg-white dark:bg-hexo-black-gray lg:duration-100'>
        <TianyiCornerOrnament position='tl' className='w-6 h-6 opacity-45' />
        <TianyiCornerOrnament position='br' className='w-6 h-6 opacity-45' />
        <div className='relative z-[1]'>{children}</div>
      </section>
    </div>
  )
}
export default Card
