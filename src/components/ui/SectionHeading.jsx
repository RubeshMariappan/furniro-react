export default function SectionHeading({ title, subtitle }) {
  return (
    <header className="mb-8 text-center md:mb-14">
      <h2 className="text-2xl font-bold md:text-[34px]">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-[#666] md:text-xl">{subtitle}</p>}
    </header>
  )
}
