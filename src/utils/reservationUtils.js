import { restaurantTables, TABLES_PER_ROW } from '../data/restaurantTables'

export function getTableIds(reservation) {
  if (!reservation) {
    return []
  }

  if (Array.isArray(reservation.tableIds)) {
    return reservation.tableIds
  }

  if (reservation.tableId) {
    return [reservation.tableId]
  }

  return []
}

export function getGuestCount(guests) {
  if (String(guests).includes('+')) {
    return Number.parseInt(guests, 10)
  }

  return Number(guests)
}

export function getTableIndex(tableId) {
  return restaurantTables.findIndex((table) => table.id === tableId)
}

export function sortTableIds(tableIds) {
  return [...tableIds].sort((a, b) => {
    return getTableIndex(a) - getTableIndex(b)
  })
}

export function areTablesJoinable(tableIds) {
  if (tableIds.length <= 1) {
    return true
  }

  const sortedIds = sortTableIds(tableIds)

  for (let i = 1; i < sortedIds.length; i++) {
    const previousIndex = getTableIndex(sortedIds[i - 1])
    const currentIndex = getTableIndex(sortedIds[i])

    const previousRow = Math.floor(previousIndex / TABLES_PER_ROW)
    const currentRow = Math.floor(currentIndex / TABLES_PER_ROW)

    const isNextToPrevious = currentIndex === previousIndex + 1
    const isSameRow = previousRow === currentRow

    if (!isNextToPrevious || !isSameRow) {
      return false
    }
  }

  return true
}

export function getTablesCapacity(tableIds) {
  return tableIds.reduce((total, tableId) => {
    const table = restaurantTables.find((item) => item.id === tableId)

    if (!table) {
      return total
    }

    return total + table.seats
  }, 0)
}

export function getTablesLabel(tableIds) {
  if (tableIds.length === 0) {
    return 'Aucune table'
  }

  return sortTableIds(tableIds).join(' + ')
}

export function getStatusClass(status) {
  return status
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(' ', '-')
}