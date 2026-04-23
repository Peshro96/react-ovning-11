import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Profile } from '../types'

// Props för edit-komponenten
interface EditProfileProps {
  profile: Profile
  onSave: (id: string, name: string, age: number) => void
  onCancel: () => void
}

// Denna komponent låter oss redigera namn och ålder på en profil
export default function EditProfile({ profile, onSave, onCancel }: EditProfileProps) {
  // Sparar de nya värdena från formuläret
  const [name, setName] = useState(profile.name)
  const [age, setAge] = useState(profile.age.toString())
  // Visar om vi väntar på svar från servern
  const [loading, setLoading] = useState(false)

  // Körs när användaren submittar redigerings-formuläret
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Kontrollera att det inte är tomt
    if (!name || !age) {
      alert('Fyll i alla fält!')
      return
    }

    setLoading(true)

    try {
      // Skickar PUT-request till servern för att uppdatera profilen
      const response = await fetch(`http://localhost:3001/api/profiles/${profile.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          age: parseInt(age),
        }),
      })

      if (!response.ok) {
        throw new Error('Kunde inte uppdatera profil')
      }

      // Säger till App.tsx att profilen är uppdaterad
      onSave(profile.id, name, parseInt(age))
      alert('Profil uppdaterad!')
    } catch (error) {
      console.error(error)
      alert('Något gick fel.')
    } finally {
      setLoading(false)
    }
  }

  // Renderar edit-formuläret
  return (
    <div style={{ border: '2px solid blue', padding: '1rem', marginBottom: '1rem' }}>
      <h2>Redigera profil</h2>

      <form onSubmit={handleSubmit}>
        <input
          type='text'
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: 'block', marginBottom: '0.5rem', padding: '0.5rem' }}
        />

        <input
          type='number'
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{ display: 'block', marginBottom: '0.5rem', padding: '0.5rem' }}
        />

        <button type='submit' disabled={loading} style={{ marginRight: '0.5rem' }}>
          {loading ? 'Sparar...' : 'Spara'}
        </button>
        <button type='button' onClick={onCancel}>
          Avbryt
        </button>
      </form>
    </div>
  )
}