import { FiArrowRight } from 'react-icons/fi'

export default function RoomSlide({ room, number, featured }) {
  return (
    <figure className={`relative shrink-0 ${featured ? 'w-full sm:w-[404px]' : 'hidden w-[372px] sm:block'}`}>
      <img src={room.image} alt={room.title} className={`w-full object-cover ${featured ? 'h-[420px] md:h-[582px]' : 'h-[350px] md:h-[486px]'}`} />
      {featured && (
        <figcaption className="absolute bottom-6 left-6 flex items-end">
          <div className="bg-white/80 p-6 backdrop-blur-sm md:p-8">
            <p className="flex items-center gap-2 font-medium text-[#616161]">
              {String(number).padStart(2, '0')} <span className="h-px w-7 bg-[#616161]" /> {room.category}
            </p>
            <p className="mt-2 text-2xl font-semibold md:text-[28px]">{room.title}</p>
          </div>
          <a href="#shop" aria-label={`Shop ${room.title}`} className="grid size-12 place-items-center bg-accent text-white">
            <FiArrowRight className="size-6" />
          </a>
        </figcaption>
      )}
    </figure>
  )
}
