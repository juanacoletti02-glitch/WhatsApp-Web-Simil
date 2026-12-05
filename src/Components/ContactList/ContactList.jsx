import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ContactContext } from "../../Context/ContactContext";
import "./ContactList.css";

const menuActions = [
  { id: "archivar", label: "Archivar chat", icon: "bi-archive" },
  { id: "silenciar", label: "Silenciar notificaciones", icon: "bi-bell-slash" },
  { id: "fijar", label: "Fijar/desfijar chat", icon: "bi-pin-angle" },
  { id: "no-leido", label: "Marcar como no leído", icon: "bi-circle" },
  { id: "favorito", label: "Añadir a favorito", icon: "bi-star" },
  { id: "lista", label: "Añadir a lista", icon: "bi-list-check" },
  { id: "bloquear", label: "Bloquear", icon: "bi-slash-circle" },
];

export default function ContactList() {
  const { contacts } = useContext(ContactContext);
  const navigate = useNavigate();
  const { contact_id } = useParams();
  const [menu, setMenu] = useState(null);
  const menuRef = useRef(null);
  const selectedChatId = Number(contact_id);

  const orderedContacts = [...contacts].sort(
    (a, b) => Number(Boolean(b.fijado)) - Number(Boolean(a.fijado)),
  );
  const activeContact = menu
    ? contacts.find((contact) => contact.id === menu.contactId)
    : null;

  useEffect(() => {
    if (!menu) return;

    function handlePointerDown(event) {
      if (menuRef.current && menuRef.current.contains(event.target)) return;
      if (event.target.closest && event.target.closest(".contact-menu-btn")) return;
      setMenu(null);
    }
    function handleScroll(event) {
      if (menuRef.current && event.target instanceof Node && menuRef.current.contains(event.target)) {
        return;
      }
      setMenu(null);
    }
    function handleResize() {
      setMenu(null);
    }

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [menu]);

  if (contacts.length === 0) {
    return <span>No hay contactos agregados</span>;
  }

  function handleSelectContact(contactId) {
    navigate(`/contact/${contactId}`);
  }

  function toggleMenu(event, contactId) {
    event.stopPropagation();

    if (menu && menu.contactId === contactId) {
      setMenu(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const estimatedHeight = 420;
    const openUp =
      rect.bottom + estimatedHeight > window.innerHeight &&
      rect.top > estimatedHeight;

    setMenu({
      contactId,
      openUp,
      top: rect.bottom + 6,
      bottom: window.innerHeight - rect.top + 6,
      right: Math.max(8, window.innerWidth - rect.right),
    });
  }

  const dropdownStyle = menu
    ? {
        position: "fixed",
        right: `${menu.right}px`,
        ...(menu.openUp
          ? { bottom: `${menu.bottom}px` }
          : { top: `${menu.top}px` }),
      }
    : undefined;

  return (
    <>
      <div className="contact-list">
        {orderedContacts.map((contact) => {
          const lastMessage = contact.mensajes[contact.mensajes.length - 1];
          const isSelected = selectedChatId === contact.id;
          const isOpen = menu?.contactId === contact.id;
          const initial = contact.nombre.charAt(0).toUpperCase();

          return (
            <div
              key={contact.id}
              className={`contact-item${isSelected ? " active" : ""}${isOpen ? " menu-open" : ""}`}
            >
              <button
                type="button"
                className="contact-main"
                onClick={() => handleSelectContact(contact.id)}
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
                  onClick={(event) => toggleMenu(event, contact.id)}
                  aria-label={`Opciones de ${contact.nombre}`}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                >
                  <i className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"}`} aria-hidden="true"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {menu && activeContact && (
        <div
          ref={menuRef}
          className="contact-dropdown"
          role="menu"
          aria-label={`Acciones de ${activeContact.nombre}`}
          style={dropdownStyle}
        >
          {menuActions.map((action) => (
            <button
              key={action.id}
              type="button"
              role="menuitem"
              className="dropdown-item"
              onClick={() => setMenu(null)}
            >
              <i className={`bi ${action.icon}`} aria-hidden="true"></i>
              <span>{action.label}</span>
            </button>
          ))}
          <div className="dropdown-divider" role="separator"></div>
          <button
            type="button"
            role="menuitem"
            className="dropdown-item"
            onClick={() => setMenu(null)}
          >
            <i className="bi bi-eraser" aria-hidden="true"></i>
            <span>Vaciar chat</span>
          </button>
          {activeContact.esGrupo && (
            <button
              type="button"
              role="menuitem"
              className="dropdown-item"
              onClick={() => setMenu(null)}
            >
              <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
              <span>Salir del grupo</span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
