import { useContext } from 'react'
import { AuthContext } from '../../Context/AuthContext'
import './IconRail.css'

const items = [
  { id: 'chats', label: 'Chats', icon: 'bi-chat-dots-fill' },
  { id: 'calls', label: 'Llamadas', icon: 'bi-telephone' },
  { id: 'status', label: 'Estados', icon: 'bi-circle' },
  { id: 'channels', label: 'Canales', icon: 'bi-megaphone' },
  { id: 'communities', label: 'Comunidades', icon: 'bi-people' },
  { id: 'meta', label: 'Meta', icon: 'bi-meta' },
]

function getInitials(name) {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function IconRail({ onOpenProfile }) {
  const { user } = useContext(AuthContext)
  const initials = getInitials(user?.username)

  return (
    <aside className="icon-rail" aria-label="Navegación principal">
      <nav>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`icon-btn${item.id === 'chats' ? ' active' : ''}`}
                aria-label={item.label}
                title={item.label}
                aria-current={item.id === 'chats' ? 'page' : undefined}
              >
                <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        className="rail-profile"
        onClick={onOpenProfile}
        aria-label="Perfil y ajustes"
        title="Perfil y ajustes"
      >
        <span className="rail-avatar" aria-hidden="true">{initials}</span>
      </button>
    </aside>
  )
}
