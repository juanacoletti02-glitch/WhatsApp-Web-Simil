import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ContactContext } from "../../Context/ContactContext";
import ContactItem from "./ContactItem";
import ContactDropdown from "./ContactDropdown";
import "./ContactList.css";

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
      if (menuRef.current && event.target instanceof Node && menuRef.current.contains(event.target)) return;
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
    const openUp = rect.bottom + estimatedHeight > window.innerHeight && rect.top > estimatedHeight;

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
        ...(menu.openUp ? { bottom: `${menu.bottom}px` } : { top: `${menu.top}px` }),
      }
    : undefined;

  return (
    <>
      <div className="contact-list">
        {orderedContacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            isSelected={selectedChatId === contact.id}
            isOpen={menu?.contactId === contact.id}
            onSelect={handleSelectContact}
            onToggleMenu={toggleMenu}
          />
        ))}
      </div>

      {menu && activeContact && (
        <ContactDropdown
          menuRef={menuRef}
          contact={activeContact}
          style={dropdownStyle}
          onClose={() => setMenu(null)}
        />
      )}
    </>
  );
}
