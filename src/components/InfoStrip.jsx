const cells = [
  { label: 'Based in', value: 'Addis Ababa, ET' },
  { label: 'Focus', value: 'Full-stack + AI' },
  { label: 'Status', value: 'Open to work', highlight: true },
  { label: 'STACK', value: 'MERN · Next.js · Python' },
]

const cellBorders = [
  'border-r border-b md:border-b-0',
  'border-b md:border-b-0 md:border-r',
  'border-r',
  '',
]

export default function InfoStrip() {
  return (
    <div className="grid grid-cols-2 border-b border-border md:grid-cols-4">
      {cells.map((cell, index) => (
        <div
          key={cell.label}
          className={`border-border p-5 md:p-6 ${cellBorders[index]}`}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink3">{cell.label}</p>
          <p className={`mt-1.5 text-base ${cell.highlight ? 'font-medium text-sage' : 'text-ink'}`}>
            {cell.value}
          </p>
        </div>
      ))}
    </div>
  )
}
