import { useContext } from 'react'
import { useNavigate } from 'react-router'
import ContactList from '../ContactList/ContactList'
import { AuthContext } from '../../Context/AuthContext'
import './Sidebar.css'

function getInitials(name) {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function SettingsView({ user, onBack, onLogout }) {
  const initials = getInitials(user?.username)

  return (
    <aside className="sidebar sidebar-settings" aria-label="Ajustes de la cuenta">
      <header className="settings-header">
        <button type="button" className="settings-back" onClick={onBack} aria-label="Volver a los chats">
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
        </button>
        <h1 className="settings-username">{user?.username || 'Usuario'}</h1>
      </header>

      <div className="settings-search">
        <i className="bi bi-search" aria-hidden="true"></i>
        <input type="text" placeholder="Buscar" aria-label="Buscar en ajustes" />
      </div>

      <div className="settings-scroll">
        <div className="settings-notice">
          <i className="bi bi-lightbulb" aria-hidden="true"></i>
          <div>
            <p className="settings-notice-title">Elegí las notificaciones</p>
            <p className="settings-notice-text">
              Recibí notificaciones de mensajes, grupos o tu estado.
            </p>
            <a
              href="#elegir-notificaciones"
              className="settings-notice-link"
              onClick={(event) => event.preventDefault()}
            >
              Elegir ahora
            </a>
          </div>
        </div>

        <div className="settings-profile">
          <div className="settings-avatar" aria-hidden="true">{initials}</div>
          <h2>{user?.username || 'Usuario'}</h2>
          <p>{user?.username ? `@${user.username.toLowerCase()}` : 'sin usuario'}</p>
        </div>

        <ul className="settings-list">
          <li>
            <button type="button" className="settings-item">
              <span className="settings-item-icon"><i className="bi bi-person" aria-hidden="true"></i></span>
              <span className="settings-item-text">
                <strong>Perfil</strong>
                <small>Nombre, foto de perfil, nombre de usuario</small>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="settings-item">
              <span className="settings-item-icon"><i className="bi bi-shield-lock" aria-hidden="true"></i></span>
              <span className="settings-item-text">
                <strong>Cuenta</strong>
                <small>Notificaciones de seguridad, información de la cuenta</small>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="settings-item">
              <span className="settings-item-icon"><i className="bi bi-lock" aria-hidden="true"></i></span>
              <span className="settings-item-text">
                <strong>Privacidad</strong>
                <small>Bloqueos, mensajes temporales, lecturas</small>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="settings-item">
              <span className="settings-item-icon"><i className="bi bi-chat-left-text" aria-hidden="true"></i></span>
              <span className="settings-item-text">
                <strong>Chats</strong>
                <small>Estilos, fondos, ajustes del chat</small>
              </span>
            </button>
          </li>
          <li>
            <button type="button" className="settings-item danger" onClick={onLogout}>
              <span className="settings-item-icon"><i className="bi bi-box-arrow-right" aria-hidden="true"></i></span>
              <span className="settings-item-text">
                <strong>Cerrar sesión</strong>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  )
}

export default function Sidebar({ view = 'chats', onBack }) {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  if (view === 'settings') {
    return <SettingsView user={user} onBack={onBack} onLogout={handleLogout} />
  }

  return (
    <aside className="sidebar" aria-label="Lista de chats">
      <header className="sidebar-header">
        <div className="sidebar-top">
          <h1 className="sidebar-logo">WhatsApp</h1>
          <div className="sidebar-actions">
            <button type="button" className="sidebar-icon-btn" aria-label="Más opciones">
              <i className="bi bi-three-dots-vertical" aria-hidden="true"></i>
            </button>
            <button type="button" className="sidebar-add-btn" aria-label="Nuevo chat">
              <i className="bi bi-plus" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div className="sidebar-search">
          <i className="bi bi-search" aria-hidden="true"></i>
          <input type="text" placeholder="Buscar" aria-label="Buscar chats" />
        </div>

        <div className="sidebar-filters" role="group" aria-label="Filtros de chats">
          <button type="button" className="filter-chip active">Todos</button>
          <button type="button" className="filter-chip">No leídos</button>
          <button type="button" className="filter-chip">Favoritos</button>
          <button type="button" className="filter-chip">Grupos</button>
          <button type="button" className="filter-chip filter-chip-icon" aria-label="Más filtros">
            <i className="bi bi-plus-lg" aria-hidden="true"></i>
          </button>
        </div>

        <button type="button" className="archived-row">
          <span className="archived-left">
            <i className="bi bi-archive" aria-hidden="true"></i>
            <span>Archivados</span>
          </span>
          <span className="archived-count" aria-hidden="true"></span>
        </button>
      </header>

      <div className="sidebar-content">
        <ContactList />
      </div>
    </aside>
  )
}
