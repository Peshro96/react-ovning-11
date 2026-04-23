import { useState, useEffect } from 'react'
import CreateProfile from './components/CreateProfile'
import ProfileList from './components/ProfileList'
import EditProfile from './components/EditProfile'
import type { Profile } from './types'

// Huvudkomponenten för appen - här samordnas allt
export default function App() {
  // Sparar listan av profiler från servern
  const [profiles, setProfiles] = useState<Profile[]>([])
  // Sparar vilken profil vi redigerar (null om vi inte redigerar något)
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null)

  // Körs när appen startar - hämtar alla profiler från servern
  useEffect(() => {
    fetchProfiles()
  }, [])

  // Hämtar alla profiler från backend
  const fetchProfiles = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/profiles')
      const data: Profile[] = await response.json()
      setProfiles(data)
    } catch (error) {
      console.error(error)
    }
  }

  // Körs när användaren klickar delete på en profil
  const handleDelete = async (id: string) => {
    // Fråga användaren om hen är säker innan vi tar bort
    if (!window.confirm('Är du säker?')) return

    try {
      // Skickar DELETE-request till servern
      const response = await fetch(`http://localhost:3001/api/profiles/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Kunde inte ta bort profil')
      }

      // Tar bort profilen från listan lokalt
      setProfiles(profiles.filter((p) => p.id !== id))
      alert('Profil borttagen!')
    } catch (error) {
      console.error(error)
      alert('Något gick fel.')
    }
  }

  // Körs när användaren sparar ändringar på en profil
  const handleSaveEdit = (id: string, name: string, age: number) => {
    // Uppdaterar profilen i listan
    setProfiles(
      profiles.map((p) =>
        p.id === id ? { ...p, name, age } : p
      )
    )
    // Stänger redigerings-formuläret
    setEditingProfile(null)
  }

  // Renderar hela appen
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Profilhanterare</h1>

      {/* Om vi redigerar en profil, visa edit-formuläret */}
      {editingProfile ? (
        <EditProfile
          profile={editingProfile}
          onSave={handleSaveEdit}
          onCancel={() => setEditingProfile(null)}
        />
      ) : (
        /* Annars visa create-formuläret */
        <CreateProfile onProfileCreated={fetchProfiles} />
      )}

      {/* Visa alla profiler */}
      <ProfileList
        profiles={profiles}
        onEdit={setEditingProfile}
        onDelete={handleDelete}
      />
    </div>
  )
}