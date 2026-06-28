export default function Loading() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="section-shell flex h-16 items-center justify-between">
        <div className="placeholder h-3 w-24 rounded-full" />
        <div className="flex gap-6">
          <div className="placeholder hidden h-3 w-10 rounded-full md:block" />
          <div className="placeholder hidden h-3 w-12 rounded-full md:block" />
          <div className="placeholder hidden h-3 w-14 rounded-full md:block" />
        </div>
      </div>
      <div className="section-shell section-block space-y-8 pt-8 md:pt-16">
        <div className="placeholder h-3 w-40 rounded-full" />
        <div className="placeholder h-24 max-w-3xl rounded-2xl" />
        <div className="placeholder h-6 max-w-2xl rounded-full" />
        <div className="flex gap-6">
          <div className="placeholder h-4 w-28 rounded-full" />
          <div className="placeholder h-4 w-24 rounded-full" />
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="placeholder h-80 rounded-2xl" />
          <div className="placeholder h-80 rounded-2xl" />
          <div className="placeholder h-80 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}
