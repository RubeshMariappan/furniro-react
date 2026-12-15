export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-1.5 text-black">
      <svg width="48" height="30" viewBox="0 0 48 30" fill="none" aria-hidden="true" className="w-9 md:w-12">
        <path d="M2 28 16 3l13 25M19 28 32 3l14 25M11 28l5-10 5 10" stroke="#b88e2f" strokeWidth="3.2" />
      </svg>
      <span className="text-2xl font-bold md:text-[34px]">Furniro</span>
    </a>
  )
}
