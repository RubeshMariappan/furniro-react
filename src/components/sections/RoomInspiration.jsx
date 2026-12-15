import { FiChevronRight } from 'react-icons/fi'
import RoomSlide from '../ui/RoomSlide.jsx'
import Dots from '../ui/Dots.jsx'
import useCarousel from '../../hooks/useCarousel.js'
import { rooms } from '../../data/content.js'

export default function RoomInspiration() {
  const { index, setIndex, next, at } = useCarousel(rooms.length)

  return (
    <section className="bg-blush">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 overflow-hidden px-4 py-11 lg:flex-row lg:items-center lg:pr-0 lg:pl-8 xl:pl-[100px]">
        <div className="shrink-0 text-center lg:w-[320px] lg:text-left xl:w-[422px]">
          <h2 className="text-3xl leading-tight font-bold md:text-[40px]">50+ Beautiful rooms inspiration</h2>
          <p className="mt-2 font-medium text-[#616161]">Our designer already made a lot of beautiful prototipe of rooms that inspire you</p>
          <a href="#shop" className="mt-6 inline-block bg-accent px-9 py-3 font-semibold text-white">Explore More</a>
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="flex items-start gap-6">
            {[0, 1, 2].map((offset) => (
              <RoomSlide key={rooms[at(offset)].id} room={rooms[at(offset)]} number={at(offset) + 1} featured={offset === 0} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next room" className="absolute top-[200px] right-3 grid size-12 place-items-center rounded-full bg-white text-accent shadow-lg md:top-[220px]">
            <FiChevronRight className="size-6" />
          </button>
          <Dots count={rooms.length} active={index} onSelect={setIndex} className="mt-5 justify-center sm:absolute sm:top-[520px] sm:left-[428px] sm:mt-0 sm:hidden md:flex" />
        </div>
      </div>
    </section>
  )
}
