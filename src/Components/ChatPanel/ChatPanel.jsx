import { useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { ContactContext } from "../../Context/ContactContext";
import MessageForm from "../MessageForm/MessageForm";
import ChatEmpty from "./ChatEmpty";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import "./ChatPanel.css";

export default function ChatPanel() {
  const { contacts, sendMessage } = useContext(ContactContext);
  const navigate = useNavigate();
  const { contact_id } = useParams();
  const selectedContact = contacts.find((contact) => contact.id === Number(contact_id));

  if (!selectedContact) {
    return <ChatEmpty />;
  }

  return (
    <main className="chat-panel">
      <ChatHeader contact={selectedContact} onBack={() => navigate("/home")} />
      <MessageList messages={selectedContact.mensajes} />
      <MessageForm onSendMessage={(content) => sendMessage(selectedContact.id, content)} />
    </main>
  );
}
