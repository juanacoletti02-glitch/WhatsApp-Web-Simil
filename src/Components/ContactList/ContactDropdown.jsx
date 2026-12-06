import "./ContactDropdown.css";

const menuActions = [
  { id: "archivar", label: "Archivar chat", icon: "bi-archive" },
  { id: "silenciar", label: "Silenciar notificaciones", icon: "bi-bell-slash" },
  { id: "fijar", label: "Fijar/desfijar chat", icon: "bi-pin-angle" },
  { id: "no-leido", label: "Marcar como no leído", icon: "bi-circle" },
  { id: "favorito", label: "Añadir a favorito", icon: "bi-star" },
  { id: "lista", label: "Añadir a lista", icon: "bi-list-check" },
  { id: "bloquear", label: "Bloquear", icon: "bi-slash-circle" },
];

export default function ContactDropdown({ menuRef, contact, style, onClose }) {
  return (
    <div
      ref={menuRef}
      className="contact-dropdown"
      role="menu"
      aria-label={`Acciones de ${contact.nombre}`}
      style={style}
    >
      {menuActions.map((action) => (
        <button
          key={action.id}
          type="button"
          role="menuitem"
          className="dropdown-item"
          onClick={onClose}
        >
          <i className={`bi ${action.icon}`} aria-hidden="true"></i>
          <span>{action.label}</span>
        </button>
      ))}
      <div className="dropdown-divider" role="separator"></div>
      <button type="button" role="menuitem" className="dropdown-item" onClick={onClose}>
        <i className="bi bi-eraser" aria-hidden="true"></i>
        <span>Vaciar chat</span>
      </button>
      {contact.esGrupo && (
        <button type="button" role="menuitem" className="dropdown-item" onClick={onClose}>
          <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
          <span>Salir del grupo</span>
        </button>
      )}
    </div>
  );
}
