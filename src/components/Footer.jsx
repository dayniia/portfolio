export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg2 py-3.5">
      <div className="section-shell flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <p className="font-display text-xs italic text-ink3">Dina Fikru © {new Date().getFullYear()}</p>
        <p className="font-mono text-[11px] tracking-[0.05em] text-ink3">
          
        </p>
      </div>
    </footer>
  )
}
