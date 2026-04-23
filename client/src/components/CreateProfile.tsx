import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

// Props för denna komponent - bara en callback när profil är skapad
interface CreateProfileProps {
  onProfileCreated: () => void
}

// Den här komponenten är ett formulär för att skapa nya profiler
export default function CreateProfile({ onProfileCreated }: CreateProfileProps) {
  // Sparar vad användaren skriver i formuläret
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [file, setFile] = useState<File | null>(null)
  // Visar om vi väntar på svar från servern
  const [loading, setLoading] = useState(false)

  // Körs när användaren väljer en bildfil
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      // Sparar den första filen som användaren valde
      setFile(e.target.files[0])
    }
  }

  // Körs när användaren submittar formuläret
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Kontrollera att allt är ifyllt
    if (!name || !age || !file) {
      alert('Fyll i alla fält!')
      return
    }

    setLoading(true)

    try {
      // Använder FormData för att kunna skicka filen tillsammans med data
      const formData = new FormData()
      formData.append('name', name)
      formData.append('age', age)
      formData.append('image', file)

      // Skickar till backend
      const response = await fetch('http://localhost:3001/api/profiles', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Kunde inte skapa profil')
      }

      // Rensa formuläret så det är tomt igen
      setName('')
      setAge('')
      setFile(null)

      // Säger till App.tsx att den ska hämta profiler igen
      onProfileCreated()
      alert('Profil skapad!')
    } catch (error) {
      console.error(error)
      alert('Något gick fel.')
    } finally {
      setLoading(false)
    }
  }

  // Renderar formuläret
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <h2>Skapa ny profil</h2>

      <input
        type='text'
        placeholder='Namn'
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: '0.5rem', width: '200px' }}
      />

      <input
        type='number'
        placeholder='Age'
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={{ padding: '0.5rem', width: '200px' }}
      />

      <input
        type='file'
        accept='image/*'
        onChange={handleFileChange}
        style={{ width: '200px' }}
      />

      <button type='submit' disabled={loading}>
        {loading ? 'Skapar...' : 'Skapa profil'}
      </button>
    </form>
  )
}