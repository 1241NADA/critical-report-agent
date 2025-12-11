import "../styles/Card.css"

export default function Card({ title, children, icon, metric, trend, status = "normal" }) {
  return (
    <div className={`card card--${status}`}>
      <div className="card__header">
        {icon && <div className="card__icon">{icon}</div>}
        <h3 className="card__title">{title}</h3>
        {trend && (
          <span className={`card__trend card__trend--${trend > 0 ? "up" : "down"}`}>
            {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </span>
        )}
      </div>
      {metric && (
        <div className="card__metric">
          <span className="card__metric-value">{metric}</span>
        </div>
      )}
      <div className="card__content">{children}</div>
    </div>
  )
}
