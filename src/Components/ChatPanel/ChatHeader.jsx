import "./ChatHeader.css";

export default function ChatHeader({ contact, onBack }) {
  const initial = contact.nombre.charAt(0).toUpperCase();

  return (
    <header className="chat-header">
      <button type="button" className="back-btn" onClick={onBack} aria-label="Volver a la lista de chats">
        <i className="bi bi-arrow-left" aria-hidden="true"></i>
      </button>

      <div className="chat-header-profile">
        <div className="chat-header-avatar" aria-hidden="true">{initial}</div>
        <div className="chat-header-info">
          <h2>{contact.nombre}</h2>
          <p>{contact.estado}</p>
        </div>
      </div>

      <div className="chat-header-actions">
        <button type="button" className="chat-action-btn" aria-label="Videollamada" title="Videollamada">
          <i className="bi bi-camera-video" aria-hidden="true"></i>
        </button>
        <button type="button" className="chat-action-btn" aria-label="Llamada" title="Llamada">
          <i className="bi bi-telephone" aria-hidden="true"></i>
        </button>
        <button type="button" className="chat-action-btn" aria-label="Buscar" title="Buscar">
          <i className="bi bi-search" aria-hidden="true"></i>
        </button>
        <button type="button" className="chat-action-btn" aria-label="Menú" title="Menú">
          <i className="bi bi-three-dots-vertical" aria-hidden="true"></i>
        </button>
      </div>
    </header>
  );
}
