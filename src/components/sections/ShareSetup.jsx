import { gallery } from '../../data/content.js'

export default function ShareSetup() {
  return (
    <section className="mx-auto max-w-[1440px] overflow-hidden pb-12">
      <header className="mb-6 px-4 text-center">
        <p className="font-semibold text-[#616161] md:text-xl">Share your setup with</p>
        <h2 className="text-[28px] font-bold md:text-[40px]">#FurniroFurniture</h2>
      </header>
      <div className="grid grid-cols-2 gap-3 px-4 lg:relative lg:block lg:aspect-[1440/745] lg:px-0">
        {gallery.map(({ id, image, pos }) => (
          <div key={id} style={pos} className="max-lg:!h-44 max-lg:!w-full max-lg:[&:nth-child(n+9)]:!hidden lg:absolute">
            <img src={image} alt="" loading="lazy" className="size-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  )
}
