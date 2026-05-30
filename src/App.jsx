import { useEffect, useState } from 'react'
import './App.css'

import Hero from './components/Hero'
import StatsGrid from './components/StatsGrid'
import ReservationForm from './components/ReservationForm'
import FloorPlan from './components/FloorPlan'
import ReservationList from './components/ReservationList'

import { restaurantTables } from './data/restaurantTables'

import {
  areTablesJoinable,
  getGuestCount,
  getTableIds,
  getTablesCapacity,
  getTablesLabel,
  sortTableIds,
} from './utils/reservationUtils'

function App() {
  const [reservations, setReservations] = useState(() => {
    const savedReservations = localStorage.getItem('restaurantReservations')

    if (savedReservations) {
      try {
        const parsedReservations = JSON.parse(savedReservations)

        return parsedReservations.map((reservation) => {
          const tableIds = Array.isArray(reservation.tableIds)
            ? reservation.tableIds
            : reservation.tableId
              ? [reservation.tableId]
              : []

          return {
            ...reservation,
            tableIds,
          }
        })
      } catch {
        return []
      }
    }

    return []
  })

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    occasion: 'Aucune',
    status: 'Confirmée',
    notes: '',
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Tous')
  const [selectedReservationId, setSelectedReservationId] = useState(null)
  const [tableError, setTableError] = useState('')
  const [combineMode, setCombineMode] = useState(false)
  const [tableSelection, setTableSelection] = useState([])

  useEffect(() => {
    localStorage.setItem('restaurantReservations', JSON.stringify(reservations))
  }, [reservations])

  const selectedReservation = reservations.find((reservation) => {
    return reservation.id === selectedReservationId
  })

  const selectedReservationTableIds = getTableIds(selectedReservation)

  const selectedGuestCount = selectedReservation
    ? getGuestCount(selectedReservation.guests)
    : 0

  const selectedReservationCapacity = getTablesCapacity(selectedReservationTableIds)

  const tableSelectionCapacity = getTablesCapacity(tableSelection)

  const recommendedSingleTables = selectedReservation
    ? restaurantTables.filter((table) => {
        const occupiedReservation = getReservationByTable(table.id)

        const isAvailable =
          !occupiedReservation || occupiedReservation.id === selectedReservation.id

        return table.seats >= selectedGuestCount && isAvailable
      })
    : []

  const availableComboTables = selectedReservation
    ? restaurantTables.filter((table) => {
        const occupiedReservation = getReservationByTable(table.id)

        return (
          !occupiedReservation || occupiedReservation.id === selectedReservation.id
        )
      })
    : []

  const totalReservations = reservations.length

  const confirmedReservations = reservations.filter((reservation) => {
    return reservation.status === 'Confirmée'
  }).length

  const pendingReservations = reservations.filter((reservation) => {
    return reservation.status === 'En attente'
  }).length

  const occupiedTables = reservations.reduce((total, reservation) => {
    if (reservation.status === 'Annulée') {
      return total
    }

    return total + getTableIds(reservation).length
  }, 0)

  const filteredReservations = reservations.filter((reservation) => {
    const matchesStatus =
      statusFilter === 'Tous' || reservation.status === statusFilter

    const matchesSearch =
      reservation.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (reservation.email || '').toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesSearch
  })

  function getReservationByTable(tableId) {
    return reservations.find((reservation) => {
      return (
        reservation.status !== 'Annulée' && getTableIds(reservation).includes(tableId)
      )
    })
  }

  function getMergedGroupByTable(tableId) {
    const reservation = reservations.find((item) => {
      return (
        item.status !== 'Annulée' &&
        getTableIds(item).length > 1 &&
        getTableIds(item).includes(tableId)
      )
    })

    if (!reservation) {
      return null
    }

    const tableIds = sortTableIds(getTableIds(reservation))

    return {
      reservation,
      tableIds,
      primaryTableId: tableIds[0],
      capacity: getTablesCapacity(tableIds),
      label: getTablesLabel(tableIds),
    }
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newReservation = {
      id: Date.now(),
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      occasion: formData.occasion,
      status: formData.status,
      notes: formData.notes,
      tableIds: [],
      createdAt: new Date().toLocaleDateString('fr-CA'),
    }

    setReservations([newReservation, ...reservations])
    setSelectedReservationId(newReservation.id)
    setCombineMode(false)
    setTableSelection([])
    setTableError('Choisis maintenant une table adaptée au nombre d’invités.')

    setFormData({
      fullName: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      guests: '2',
      occasion: 'Aucune',
      status: 'Confirmée',
      notes: '',
    })
  }

  function handleDelete(id) {
    const updatedReservations = reservations.filter((reservation) => {
      return reservation.id !== id
    })

    setReservations(updatedReservations)

    if (selectedReservationId === id) {
      setSelectedReservationId(null)
      setTableSelection([])
      setTableError('')
      setCombineMode(false)
    }
  }

  function handleStatusChange(id, newStatus) {
    const updatedReservations = reservations.map((reservation) => {
      if (reservation.id === id) {
        return {
          ...reservation,
          status: newStatus,
          tableIds: newStatus === 'Annulée' ? [] : getTableIds(reservation),
        }
      }

      return reservation
    })

    setReservations(updatedReservations)

    if (selectedReservationId === id && newStatus === 'Annulée') {
      setTableSelection([])
      setTableError('La réservation est annulée, les tables ont été libérées.')
    }
  }

  function handleSelectReservation(id) {
    const reservation = reservations.find((item) => item.id === id)

    setSelectedReservationId(id)
    setTableSelection(getTableIds(reservation))
    setTableError('')
    setCombineMode(false)
  }

  function handleToggleCombineMode() {
    if (!selectedReservation) {
      setTableError('Sélectionne d’abord une réservation.')
      return
    }

    if (selectedReservation.status === 'Annulée') {
      setTableError('Impossible d’assigner une table à une réservation annulée.')
      return
    }

    setCombineMode(!combineMode)
    setTableSelection(getTableIds(selectedReservation))
    setTableError('')
  }

  function handleAssignSingleTable(tableId) {
    if (!selectedReservation) {
      setTableError('Sélectionne d’abord une réservation.')
      return
    }

    if (selectedReservation.status === 'Annulée') {
      setTableError('Impossible d’assigner une table à une réservation annulée.')
      return
    }

    const selectedTable = restaurantTables.find((table) => table.id === tableId)

    if (!selectedTable) {
      return
    }

    if (selectedTable.seats < selectedGuestCount) {
      setTableError(
        `Erreur : la table ${selectedTable.id} a seulement ${selectedTable.seats} places. Choisissez une table avec au moins ${selectedGuestCount} places ou activez le mode combinaison.`
      )
      return
    }

    const tableAlreadyTaken = getReservationByTable(tableId)

    if (tableAlreadyTaken && tableAlreadyTaken.id !== selectedReservation.id) {
      setTableError(
        `Erreur : la table ${selectedTable.id} est déjà prise par ${tableAlreadyTaken.fullName}.`
      )
      return
    }

    const currentTables = getTableIds(selectedReservation)
    const newTableIds =
      currentTables.length === 1 && currentTables[0] === tableId ? [] : [tableId]

    const updatedReservations = reservations.map((reservation) => {
      if (reservation.id === selectedReservation.id) {
        return {
          ...reservation,
          tableIds: newTableIds,
        }
      }

      return reservation
    })

    setReservations(updatedReservations)
    setTableSelection(newTableIds)
    setTableError('')
  }

  function handleToggleTableInCombination(tableId) {
    if (!selectedReservation) {
      setTableError('Sélectionne d’abord une réservation.')
      return
    }

    if (selectedReservation.status === 'Annulée') {
      setTableError('Impossible d’assigner une table à une réservation annulée.')
      return
    }

    const occupiedReservation = getReservationByTable(tableId)

    if (occupiedReservation && occupiedReservation.id !== selectedReservation.id) {
      setTableError(
        `Erreur : la table ${tableId} est déjà prise par ${occupiedReservation.fullName}.`
      )
      return
    }

    const alreadySelected = tableSelection.includes(tableId)

    const updatedSelection = alreadySelected
      ? tableSelection.filter((id) => id !== tableId)
      : [...tableSelection, tableId]

    setTableSelection(sortTableIds(updatedSelection))

    const capacity = getTablesCapacity(updatedSelection)

    if (updatedSelection.length > 1 && !areTablesJoinable(updatedSelection)) {
      setTableError(
        'Les tables combinées doivent être côte à côte sur la même rangée pour pouvoir être jumelées.'
      )
      return
    }

    if (capacity < selectedGuestCount) {
      setTableError(
        `Capacité sélectionnée : ${capacity}/${selectedGuestCount} places. Ajoute une autre table.`
      )
    } else {
      setTableError('')
    }
  }

  function handleAssignCombination() {
    if (!selectedReservation) {
      setTableError('Sélectionne d’abord une réservation.')
      return
    }

    if (tableSelection.length === 0) {
      setTableError('Sélectionne au moins une table.')
      return
    }

    if (!areTablesJoinable(tableSelection)) {
      setTableError(
        'Erreur : seules les tables côte à côte sur la même rangée peuvent être jumelées.'
      )
      return
    }

    if (tableSelectionCapacity < selectedGuestCount) {
      setTableError(
        `Erreur : la combinaison choisie donne ${tableSelectionCapacity} places, mais la réservation est pour ${selectedGuestCount} personnes.`
      )
      return
    }

    const unavailableTable = tableSelection.find((tableId) => {
      const reservation = getReservationByTable(tableId)

      return reservation && reservation.id !== selectedReservation.id
    })

    if (unavailableTable) {
      setTableError(`Erreur : la table ${unavailableTable} est déjà prise.`)
      return
    }

    const sortedSelection = sortTableIds(tableSelection)

    const updatedReservations = reservations.map((reservation) => {
      if (reservation.id === selectedReservation.id) {
        return {
          ...reservation,
          tableIds: sortedSelection,
        }
      }

      return reservation
    })

    setReservations(updatedReservations)
    setTableSelection(sortedSelection)
    setTableError('')
  }

  function handleRemoveTables(id) {
    const updatedReservations = reservations.map((reservation) => {
      if (reservation.id === id) {
        return {
          ...reservation,
          tableIds: [],
        }
      }

      return reservation
    })

    setReservations(updatedReservations)

    if (selectedReservationId === id) {
      setTableSelection([])
    }
  }

  function handleTableClick(tableId) {
    if (combineMode) {
      handleToggleTableInCombination(tableId)
    } else {
      handleAssignSingleTable(tableId)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <Hero
          occupiedTables={occupiedTables}
          totalTables={restaurantTables.length}
        />

        <StatsGrid
          totalReservations={totalReservations}
          confirmedReservations={confirmedReservations}
          pendingReservations={pendingReservations}
          occupiedTables={occupiedTables}
        />

        <section className="restaurant-layout">
          <ReservationForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
          />

          <FloorPlan
            selectedReservation={selectedReservation}
            selectedGuestCount={selectedGuestCount}
            selectedReservationTableIds={selectedReservationTableIds}
            selectedReservationCapacity={selectedReservationCapacity}
            recommendedSingleTables={recommendedSingleTables}
            combineMode={combineMode}
            tableSelection={tableSelection}
            tableSelectionCapacity={tableSelectionCapacity}
            tableError={tableError}
            handleToggleCombineMode={handleToggleCombineMode}
            handleAssignCombination={handleAssignCombination}
            handleTableClick={handleTableClick}
            getReservationByTable={getReservationByTable}
            getMergedGroupByTable={getMergedGroupByTable}
            availableComboTables={availableComboTables}
          />
        </section>

        <ReservationList
          filteredReservations={filteredReservations}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          selectedReservationId={selectedReservationId}
          handleSelectReservation={handleSelectReservation}
          handleStatusChange={handleStatusChange}
          handleDelete={handleDelete}
          handleRemoveTables={handleRemoveTables}
        />
      </div>
    </div>
  )
}

export default App