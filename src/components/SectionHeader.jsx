export default function SectionHeader({ eyebrow, title, text, centered = false }) {
  return (
    <div className={centered ? 'section-header centered' : 'section-header'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
