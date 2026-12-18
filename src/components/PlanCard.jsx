import "./PlanCard.css"

export default function PlanCard ({time, place, memo=""}) {

  return (
    <article className="plan-card">
      <p className="plan-time">{time}</p>
      <h3 className="plan-place">{place}</h3>
      <p className="plan-memo">{memo}</p>
    </article>
  )
}