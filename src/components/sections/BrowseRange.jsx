import SectionHeading from '../ui/SectionHeading.jsx'
import RangeCard from '../ui/RangeCard.jsx'
import { ranges } from '../../data/content.js'

export default function BrowseRange() {
  return (
    <section id="about" className="mx-auto max-w-[1220px] px-4 pt-12 md:pt-14">
      <SectionHeading title="Browse The Range" subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
      <div className="grid grid-cols-3 gap-2 md:gap-5">
        {ranges.map((range) => (
          <RangeCard key={range.id} {...range} />
        ))}
      </div>
    </section>
  )
}
