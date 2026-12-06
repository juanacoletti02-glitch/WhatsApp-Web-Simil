import SettingsItem from "./SettingsItem";
import "./SettingsView.css";

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function SettingsView({ user, onBack, onLogout }) {
  const initials = getInitials(user?.username);

  return (
    <aside className="sidebar sidebar-settings" aria-label="Ajustes de la cuenta">
      <header className="settings-header">
        <button type="button" className="settings-back" onClick={onBack} aria-label="Volver a los chats">
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
        </button>
        <h1 className="settings-username">{user?.username || "Usuario"}</h1>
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
            <p className="settings-notice-text">Recibí notificaciones de mensajes, grupos o tu estado.</p>
            <a href="#elegir-notificaciones" className="settings-notice-link" onClick={(event) => event.preventDefault()}>
              Elegir ahora
            </a>
          </div>
        </div>

        <div className="settings-profile">
          <div className="settings-avatar" aria-hidden="true">{initials}</div>
          <h2>{user?.username || "Usuario"}</h2>
          <p>{user?.username ? `@${user.username.toLowerCase()}` : "sin usuario"}</p>
        </div>

        <ul className="settings-list">
          <SettingsItem icon="bi-person" title="Perfil" description="Nombre, foto de perfil, nombre de usuario" />
          <SettingsItem icon="bi-shield-lock" title="Cuenta" description="Notificaciones de seguridad, información de la cuenta" />
          <SettingsItem icon="bi-lock" title="Privacidad" description="Bloqueos, mensajes temporales, lecturas" />
          <SettingsItem icon="bi-chat-left-text" title="Chats" description="Estilos, fondos, ajustes del chat" />
          <SettingsItem icon="bi-box-arrow-right" title="Cerrar sesión" danger onClick={onLogout} />
        </ul>
      </div>
    </aside>
  );
}
