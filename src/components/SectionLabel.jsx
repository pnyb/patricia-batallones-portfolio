export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 mb-12 md:mb-14">
      <span className="label">{children}</span>
      <div className="flex-1 rule" />
    </div>
  )
}
