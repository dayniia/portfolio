export default function Loading() {
  return (
    <div className="min-h-screen bg-page">
      <div className="site-shell">
        <div className="section-shell flex h-[58px] items-center justify-between border-b border-border bg-bg2">
          <div className="placeholder h-9 w-9 rounded-full" />
          <div className="flex gap-3">
            <div className="placeholder hidden h-3 w-10 rounded-full sm:block" />
            <div className="placeholder hidden h-3 w-12 rounded-full sm:block" />
            <div className="placeholder hidden h-3 w-14 rounded-full sm:block" />
          </div>
        </div>
        <div className="placeholder h-[min(52vw,420px)] min-h-[280px] border-b border-border" />
        <div className="grid grid-cols-2 border-b border-border md:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-border p-5 md:p-6 [&:not(:last-child)]:border-r">
              <div className="placeholder h-2 w-16 rounded-full" />
              <div className="placeholder mt-3 h-4 w-28 rounded-full" />
            </div>
          ))}
        </div>
        <div className="section-shell section-block">
          <div className="placeholder mb-8 h-3 w-28 rounded-full" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="placeholder h-72 rounded-md" />
            <div className="placeholder h-72 rounded-md" />
            <div className="placeholder h-72 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  )
}
