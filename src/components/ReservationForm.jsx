function ReservationForm({ formData, handleChange, handleSubmit }) {
  return (
    <div className="card form-card">
      <h2>Nouvelle réservation</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="fullName"
          placeholder="Nom complet"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Téléphone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <select name="guests" value={formData.guests} onChange={handleChange}>
          <option value="1">1 personne</option>
          <option value="2">2 personnes</option>
          <option value="3">3 personnes</option>
          <option value="4">4 personnes</option>
          <option value="5">5 personnes</option>
          <option value="6">6 personnes</option>
          <option value="7">7 personnes</option>
          <option value="8">8 personnes</option>
          <option value="9+">9+ personnes</option>
        </select>

        <select
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
        >
          <option>Aucune</option>
          <option>Anniversaire</option>
          <option>Date night</option>
          <option>Souper d'affaires</option>
          <option>Famille</option>
          <option>Événement spécial</option>
        </select>

        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Confirmée</option>
          <option>En attente</option>
          <option>Annulée</option>
        </select>

        <textarea
          name="notes"
          placeholder="Notes spéciales : allergies, table près de la fenêtre, chaise haute..."
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">Ajouter la réservation</button>
      </form>
    </div>
  )
}

export default ReservationForm