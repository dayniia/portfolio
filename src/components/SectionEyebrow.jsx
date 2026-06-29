export default function SectionEyebrow({ children }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <span className="h-0.5 w-6 shrink-0 bg-copper2" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper2">{children}</span>
    </div>
  )
}
