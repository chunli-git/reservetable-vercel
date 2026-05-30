import {
  getStatusClass,
  getTableIds,
  getTablesCapacity,
  getTablesLabel,
} from '../utils/reservationUtils'

function ReservationCard({
  reservation,
  isSelected,
  handleSelectReservation,
  handleStatusChange,
  handleDelete,
  handleRemoveTables,
}) {
  const reservationTableIds = getTableIds(reservation)
  const reservationCapacity = getTablesCapacity(reservationTableIds)

  return (
    <div className={`reservation-card ${isSelected ? 'selected-reservation' : ''}`}>
      <div className="reservation-main">
        <div>
          <h3>{reservation.fullName}</h3>
          <p>{reservation.phone}</p>

          {reservation.email && <p className="muted">{reservation.email}</p>}
        </div>

        <div className="reservation-details">
          <p>
            <strong>Date :</strong> {reservation.date}
          </p>
          <p>
            <strong>Heure :</strong> {reservation.time}
          </p>
          <p>
            <strong>Invités :</strong> {reservation.guests}
          </p>
          <p>
            <strong>Occasion :</strong> {reservation.occasion}
          </p>
        </div>

        {reservationTableIds.length > 0 && (
          <div className="table-assignment">
            Tables assignées : <strong>{getTablesLabel(reservationTableIds)}</strong>
            <span>{reservationCapacity} places</span>
            {reservationTableIds.length > 1 && <span>Table jumelée</span>}
            <button
              type="button"
              onClick={() => handleRemoveTables(reservation.id)}
            >
              Retirer
            </button>
          </div>
        )}

        {reservation.notes && (
          <div className="notes">
            <strong>Notes :</strong> {reservation.notes}
          </div>
        )}
      </div>

      <div className="reservation-actions">
        <button
          type="button"
          className="select-button"
          onClick={() => handleSelectReservation(reservation.id)}
        >
          Sélectionner
        </button>

        <select
          className={`status-select ${getStatusClass(reservation.status)}`}
          value={reservation.status}
          onChange={(event) =>
            handleStatusChange(reservation.id, event.target.value)
          }
        >
          <option>Confirmée</option>
          <option>En attente</option>
          <option>Annulée</option>
        </select>

        <button
          type="button"
          className="delete-button"
          onClick={() => handleDelete(reservation.id)}
        >
          Supprimer
        </button>
      </div>
    </div>
  )
}

export default ReservationCard