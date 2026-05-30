function Hero({ occupiedTables, totalTables }) {
  return (
    <header className="hero">
      <div>
        <p className="badge">Restaurant Reservation System</p>
        <h1>ReserveTable</h1>
        <p className="subtitle">
          Gérez les réservations, assignez une ou plusieurs tables et visualisez
          l’occupation du restaurant en temps réel.
        </p>
      </div>

      <div className="hero-card">
        <p>Tables prises</p>
        <h2>{occupiedTables}</h2>
        <span>sur {totalTables} tables</span>
      </div>
    </header>
  )
}

export default Hero