export default function ProductSkeleton() {
  return (
    <div className="animate-pulse bg-card" aria-hidden="true">
      <div className="aspect-[285/301] bg-[#e4e4e4]" />
      <div className="space-y-3 px-4 py-5">
        <div className="h-5 w-2/3 rounded bg-[#e4e4e4]" />
        <div className="h-3 w-1/2 rounded bg-[#e4e4e4]" />
        <div className="h-4 w-1/3 rounded bg-[#e4e4e4]" />
      </div>
    </div>
  )
}
