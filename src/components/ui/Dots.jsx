export default function Dots({ count, active, onSelect, className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === active}
          className={`grid size-7 place-items-center rounded-full border ${i === active ? 'border-accent' : 'border-transparent'}`}
        >
          <span className={`size-3 rounded-full ${i === active ? 'bg-accent' : 'bg-[#d8d8d8]'}`} />
        </button>
      ))}
    </div>
  )
}
