import { createContext, useState } from "react";
import { initialContactState } from "../data/contactData";

// eslint-disable-next-line react-refresh/only-export-components
export const ContactContext = createContext();

export function ContactContextProvider({ children }) {
  const [contacts, setContacts] = useState(initialContactState);

  function sendMessage(contactId, content) {
    const trimmedContent = content.trim();
    if (!trimmedContent) return;

    setContacts((prevContacts) =>
      prevContacts.map((contact) => {
        if (contact.id !== contactId) return contact;

        const nextId = contact.mensajes.length
          ? Math.max(...contact.mensajes.map((message) => message.id)) + 1
          : 1;

        return {
          ...contact,
          mensajes: [
            ...contact.mensajes,
            {
              id: nextId,
              autor: "YO",
              contenido: trimmedContent,
              estado: "ENVIADO",
              fecha: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ],
        };
      }),
    );
  }

  function getContactById(contactId) {
    return contacts.find((contact) => contact.id === contactId);
  }

  return (
    <ContactContext.Provider value={{ contacts, sendMessage, getContactById }}>
      {children}
    </ContactContext.Provider>
  );
}
