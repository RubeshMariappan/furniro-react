export default function TipCard({ title, date, image, active }) {
  return (
    <article className={active ? '' : 'hidden md:block'}>
      <img src={image} alt="" className="aspect-[419/268] w-full object-cover" />
      <div className={`px-5 py-5 ${active ? 'bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]' : ''}`}>
        <h3 className="text-lg leading-snug font-medium md:text-xl lg:text-2xl">{title}</h3>
        <time className="mt-2 block text-sm text-muted md:text-base">{date}</time>
      </div>
    </article>
  )
}
