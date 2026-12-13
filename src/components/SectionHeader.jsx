export default function SectionHeader({ index, eyebrow, title, children }) {
  return (
    <div className="section-header" data-reveal>
      <p className="eyebrow">
        <span className="eyebrow-index">{String(index).padStart(2, '0')}</span> {eyebrow}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </div>
  )
}
