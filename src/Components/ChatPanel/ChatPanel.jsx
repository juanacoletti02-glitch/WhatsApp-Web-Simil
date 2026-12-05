import { useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { ContactContext } from "../../Context/ContactContext";
import MessageForm from "../MessageForm/MessageForm";
import "./ChatPanel.css";

function getTime(fecha) {
  if (!fecha) return "";
  const match = fecha.match(/(\d{1,2}:\d{2})/);
  return match ? match[1] : fecha;
}

export default function ChatPanel() {
  const { contacts, sendMessage } = useContext(ContactContext);
  const navigate = useNavigate();
  const { contact_id } = useParams();
  const chatId = Number(contact_id);
  const selectedContact = contacts.find((contact) => contact.id === chatId);

  function handleBack() {
    navigate("/home");
  }

  if (!selectedContact) {
    return (
      <main className="chat-panel">
        <div className="chat-empty">
          <div>
            <h2>WhatsApp</h2>
            <p>Seleccioná un chat para comenzar a enviar mensajes.</p>
          </div>
        </div>
      </main>
    );
  }

  function handleSendMessage(content) {
    sendMessage(selectedContact.id, content);
  }

  const initial = selectedContact.nombre.charAt(0).toUpperCase();

  return (
    <main className="chat-panel">
      <header className="chat-header">
        <button type="button" className="back-btn" onClick={handleBack} aria-label="Volver a la lista de chats">
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
        </button>

        <div className="chat-header-profile">
          <div className="chat-header-avatar" aria-hidden="true">{initial}</div>
          <div className="chat-header-info">
            <h2>{selectedContact.nombre}</h2>
            <p>{selectedContact.estado}</p>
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

      <section className="message-list" aria-label="Mensajes">
        {selectedContact.mensajes.map((message) => {
          const isMine = message.autor === "YO";

          return (
            <article key={message.id} className={`message${isMine ? " mine" : ""}`}>
              <p>{message.contenido}</p>
              <div className="message-meta">
                <span className="message-time">{getTime(message.fecha)}</span>
                {isMine && (
                  <i className="bi bi-check2-all message-ticks" aria-label="Enviado" title="Enviado"></i>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <MessageForm onSendMessage={handleSendMessage} />
    </main>
  );
}
