export default function DaySecion({title, children}) {
  return (
    <section className="day-section">
      <h2 className="day-title">{title}</h2>
      <div className="plan-list">{children}</div>
    </section>
  )
}