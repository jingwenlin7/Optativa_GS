function StatCard({ label, value }) {
  return (
    <div className="ad-stat">
      <span className="ad-stat__label">{label}</span>
      <strong className="ad-stat__value">{value}</strong>
    </div>
  )
}

export default StatCard
