import { FiChevronRight } from 'react-icons/fi'
import TipCard from '../ui/TipCard.jsx'
import Dots from '../ui/Dots.jsx'
import useCarousel from '../../hooks/useCarousel.js'
import { tips } from '../../data/content.js'

export default function Tips() {
  const { index, setIndex, next, at } = useCarousel(tips.length, 1)

  return (
    <section className="mx-auto max-w-[1386px] px-4 py-12 md:px-8">
      <h2 className="mb-6 text-center text-2xl font-bold md:text-[34px]">Tips &amp; Tricks</h2>
      <div className="relative">
        <div className="grid items-start gap-8 md:grid-cols-3">
          {[-1, 0, 1].map((offset) => (
            <TipCard key={tips[at(offset)].id} {...tips[at(offset)]} active={offset === 0} />
          ))}
        </div>
        <button type="button" onClick={next} aria-label="Next tip" className="absolute top-[30%] -right-2 grid size-12 place-items-center rounded-full bg-white text-ink shadow-lg md:-right-6">
          <FiChevronRight className="size-6" />
        </button>
      </div>
      <Dots count={tips.length} active={index} onSelect={setIndex} className="mt-8 justify-center" />
    </section>
  )
}
