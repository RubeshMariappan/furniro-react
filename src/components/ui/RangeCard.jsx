export default function RangeCard({ title, image }) {
  return (
    <a href="#shop" className="group block text-center">
      <div className="aspect-[381/480] overflow-hidden rounded-[10px]">
        <img src={image} alt={`${title} room`} className="size-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <h3 className="mt-3 text-base font-semibold md:mt-8 md:text-2xl">{title}</h3>
    </a>
  )
}
