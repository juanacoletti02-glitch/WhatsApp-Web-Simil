import "./ContactItem.css";

export default function ContactItem({ contact, isSelected, isOpen, onSelect, onToggleMenu }) {
  const lastMessage = contact.mensajes[contact.mensajes.length - 1];
  const initial = contact.nombre.charAt(0).toUpperCase();

  return (
    <div className={`contact-item${isSelected ? " active" : ""}${isOpen ? " menu-open" : ""}`}>
      <button
        type="button"
        className="contact-main"
        onClick={() => onSelect(contact.id)}
        aria-pressed={isSelected}
      >
        <div className="contact-avatar" aria-hidden="true">
          {initial}
        </div>
        <div className="contact-body">
          <div className="contact-top">
            <h2>{contact.nombre}</h2>
            <small>{contact.ultima_conexion}</small>
          </div>
          <p>{lastMessage ? lastMessage.contenido : "Sin mensajes"}</p>
        </div>
      </button>

      <div className="contact-actions">
        <i
          className={`bi contact-pin ${contact.fijado ? "bi-pin-angle-fill is-pinned" : "bi-pin-angle"}`}
          aria-hidden="true"
          title={contact.fijado ? "Chat fijado" : "Anclar chat"}
        ></i>
        <button
          type="button"
          className="contact-menu-btn"
          onClick={(event) => onToggleMenu(event, contact.id)}
          aria-label={`Opciones de ${contact.nombre}`}
          aria-expanded={isOpen}
          aria-haspopup="menu"
        >
          <i className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"}`} aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
}
