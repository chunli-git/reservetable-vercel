import ReservationCard from './ReservationCard'

function ReservationList({
  filteredReservations,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  selectedReservationId,
  handleSelectReservation,
  handleStatusChange,
  handleDelete,
  handleRemoveTables,
}) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>Réservations</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Rechercher par nom, téléphone ou email"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>Tous</option>
            <option>Confirmée</option>
            <option>En attente</option>
            <option>Annulée</option>
          </select>
        </div>
      </div>

      {filteredReservations.length === 0 ? (
        <p className="empty">Aucune réservation trouvée.</p>
      ) : (
        <div className="reservations-list">
          {filteredReservations.map((reservation) => (
            <ReservationCard
              key={reservation.id}
              reservation={reservation}
              isSelected={selectedReservationId === reservation.id}
              handleSelectReservation={handleSelectReservation}
              handleStatusChange={handleStatusChange}
              handleDelete={handleDelete}
              handleRemoveTables={handleRemoveTables}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ReservationList