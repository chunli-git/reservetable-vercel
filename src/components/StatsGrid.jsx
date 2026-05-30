function StatsGrid({
  totalReservations,
  confirmedReservations,
  pendingReservations,
  occupiedTables,
}) {
  return (
    <section className="stats-grid">
      <div className="stat-card">
        <p>Total réservations</p>
        <h2>{totalReservations}</h2>
      </div>

      <div className="stat-card">
        <p>Confirmées</p>
        <h2>{confirmedReservations}</h2>
      </div>

      <div className="stat-card">
        <p>En attente</p>
        <h2>{pendingReservations}</h2>
      </div>

      <div className="stat-card">
        <p>Tables prises</p>
        <h2>{occupiedTables}</h2>
      </div>
    </section>
  )
}

export default StatsGrid