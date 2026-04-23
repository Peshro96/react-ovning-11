import type { Profile } from '../types'

// Props för ett enskilt profil-kort
interface ProfileCardProps {
  profile: Profile
  onEdit: (profile: Profile) => void
  onDelete: (id: string) => void
}

// Denna komponent visar en enskild profil som ett kort
export default function ProfileCard({ profile, onEdit, onDelete }: ProfileCardProps) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '1rem',
        marginBottom: '1rem',
        borderRadius: '8px',
        maxWidth: '300px',
      }}
    >
      {/* Visa profil-bilden */}
      <img
        src={profile.image}
        alt={profile.name}
        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
      />
      {/* Visa namn och ålder */}
      <h3>{profile.name}</h3>
      <p>Age: {profile.age}</p>

      {/* Edit-knapp */}
      <button
        onClick={() => onEdit(profile)}
        style={{ marginRight: '0.5rem', padding: '0.5rem 1rem' }}
      >
        Edit
      </button>
      {/* Delete-knapp */}
      <button
        onClick={() => onDelete(profile.id)}
        style={{ padding: '0.5rem 1rem', background: 'red', color: 'white' }}
      >
        Delete
      </button>
    </div>
  )
}