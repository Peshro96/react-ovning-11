import type { Profile } from '../types'
import ProfileCard from './ProfileCard'

// Props för denna komponent
interface ProfileListProps {
  profiles: Profile[]
  onEdit: (profile: Profile) => void
  onDelete: (id: string) => void
}

// Den här komponenten visar oss alla profiler i ett rutnät
export default function ProfileList({ profiles, onEdit, onDelete }: ProfileListProps) {
  // Om det inte finns några profiler, visa ett meddelande
  if (profiles.length === 0) {
    return <p>Ingen profiler än. Skapa en!</p>
  }

  // Visa alla profiler som kort i ett grid-layout
  return (
    <div>
      <h2>Alla profiler</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 300px)', gap: '1rem' }}>
        {/* Loop genom alla profiler och visa varje som ett kort */}
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}