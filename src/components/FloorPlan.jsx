import { restaurantTables } from '../data/restaurantTables'
import { getTablesLabel } from '../utils/reservationUtils'

function FloorPlan({
  selectedReservation,
  selectedGuestCount,
  selectedReservationTableIds,
  selectedReservationCapacity,
  recommendedSingleTables,
  combineMode,
  tableSelection,
  tableSelectionCapacity,
  tableError,
  handleToggleCombineMode,
  handleAssignCombination,
  handleTableClick,
  getReservationByTable,
  getMergedGroupByTable,
  availableComboTables,
}) {
  return (
    <div className="card floor-card">
      <div className="floor-header">
        <div>
          <h2>Plan de salle</h2>
          <p>
            Sélectionne une réservation, puis assigne une table ou combine
            plusieurs tables côte à côte.
          </p>
        </div>
      </div>

      {selectedReservation ? (
        <div className="selected-box">
          <p>Réservation sélectionnée</p>
          <strong>{selectedReservation.fullName}</strong>
          <span>
            {selectedGuestCount} invité(s) ·{' '}
            {selectedReservation.time || 'Heure non définie'}
          </span>

          {selectedReservationTableIds.length > 0 && (
            <span>
              Assignée : {getTablesLabel(selectedReservationTableIds)} ·{' '}
              {selectedReservationCapacity} places
            </span>
          )}
        </div>
      ) : (
        <div className="selected-box empty-selection">
          <p>Aucune réservation sélectionnée</p>
          <strong>Clique sur “Sélectionner” dans une réservation.</strong>
        </div>
      )}

      {selectedReservation && (
        <div className="capacity-hint">
          {!combineMode ? (
            <>
              <strong>Tables adaptées :</strong>{' '}
              {recommendedSingleTables.length > 0
                ? recommendedSingleTables.map((table) => table.id).join(', ')
                : 'Aucune table seule disponible avec assez de places.'}
            </>
          ) : (
            <>
              <strong>Mode combinaison :</strong> {getTablesLabel(tableSelection)} ·{' '}
              {tableSelectionCapacity}/{selectedGuestCount} places
            </>
          )}
        </div>
      )}

      <div className="floor-actions">
        <button
          type="button"
          className={`combine-toggle ${combineMode ? 'active-combine' : ''}`}
          onClick={handleToggleCombineMode}
        >
          {combineMode ? 'Mode combinaison activé' : 'Combiner des tables'}
        </button>

        {combineMode && (
          <button
            type="button"
            className="assign-combo-button"
            onClick={handleAssignCombination}
          >
            Assigner la combinaison
          </button>
        )}
      </div>

      {tableError && <div className="table-error">{tableError}</div>}

      {combineMode && (
        <div className="combo-progress">
          <div>
            <strong>Capacité sélectionnée</strong>
            <p>
              {tableSelectionCapacity} places sur {selectedGuestCount} requises
            </p>
          </div>

          <div className="combo-bar">
            <div
              className="combo-bar-fill"
              style={{
                width: `${Math.min(
                  (tableSelectionCapacity / selectedGuestCount) * 100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>
      )}

      <div className="floor-plan">
        <div className="floor-label window-label">Fenêtre</div>
        <div className="floor-label bar-label">Bar</div>
        <div className="floor-label entrance-label">Entrée</div>

        {restaurantTables.map((table) => {
          const mergedGroup = getMergedGroupByTable(table.id)

          if (mergedGroup && mergedGroup.primaryTableId !== table.id) {
            return null
          }

          const occupiedReservation = mergedGroup
            ? mergedGroup.reservation
            : getReservationByTable(table.id)

          const isOccupied = Boolean(occupiedReservation)

          const isAssignedToSelected = selectedReservationTableIds.includes(
            table.id
          )

          const isTakenByAnother =
            isOccupied &&
            selectedReservation &&
            occupiedReservation.id !== selectedReservation.id

          const isSuitableSingle =
            selectedReservation && table.seats >= selectedGuestCount

          const isRecommendedSingle =
            selectedReservation &&
            !combineMode &&
            !mergedGroup &&
            isSuitableSingle &&
            !isTakenByAnother

          const isTooSmallSingle =
            selectedReservation &&
            !combineMode &&
            !mergedGroup &&
            !isSuitableSingle &&
            !isTakenByAnother

          const isSelectedInCombination = tableSelection.includes(table.id)

          const isAvailableForCombination =
            combineMode &&
            selectedReservation &&
            !mergedGroup &&
            availableComboTables.some((item) => item.id === table.id)

          const tableCapacity = mergedGroup ? mergedGroup.capacity : table.seats
          const tableLabel = mergedGroup ? mergedGroup.label : `T${table.label}`

          return (
            <button
              key={table.id}
              type="button"
              style={
                mergedGroup
                  ? { gridColumn: `span ${mergedGroup.tableIds.length}` }
                  : undefined
              }
              className={`table-button ${
  isOccupied ? 'occupied' : 'available'
} ${isAssignedToSelected ? 'selected-table assigned-table' : ''} ${
  isRecommendedSingle ? 'recommended-table' : ''
} ${isTooSmallSingle ? 'too-small-table' : ''} ${
  isSelectedInCombination ? 'combo-selected-table' : ''
} ${isAvailableForCombination ? 'combo-available-table' : ''} ${
  mergedGroup ? 'merged-table' : ''
}`}
              onClick={() => handleTableClick(table.id)}
              disabled={!selectedReservation || isTakenByAnother}
            >
              <span className={mergedGroup ? 'merged-title' : 'table-number'}>
                {tableLabel}
              </span>

              <span className="table-seats">{tableCapacity} places</span>

              <span className="table-area">
                {mergedGroup ? 'Table jumelée' : table.area}
              </span>

              {isRecommendedSingle && !isAssignedToSelected && (
                <span className="table-suggestion">Adaptée</span>
              )}

              {isTooSmallSingle && (
                <span className="table-warning">Trop petite</span>
              )}

              {combineMode && isSelectedInCombination && (
                <span className="table-suggestion">Choisie</span>
              )}

              {occupiedReservation && (
                <span className="table-guest">
                  {occupiedReservation.fullName}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="legend">
        <span>
          <i className="legend-dot available-dot"></i> Disponible
        </span>
        <span>
          <i className="legend-dot recommended-dot"></i> Adaptée
        </span>
        <span>
          <i className="legend-dot combo-dot"></i> Combinée
        </span>
        <span>
          <i className="legend-dot merged-dot"></i> Table jumelée
        </span>
        <span>
          <i className="legend-dot too-small-dot"></i> Trop petite
        </span>
        <span>
          <i className="legend-dot occupied-dot"></i> Prise
        </span>
      </div>
    </div>
  )
}

export default FloorPlan