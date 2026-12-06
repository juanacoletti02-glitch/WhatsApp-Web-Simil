import MessageItem from "./MessageItem";
import "./MessageList.css";

export default function MessageList({ messages }) {
  return (
    <section className="message-list" aria-label="Mensajes">
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
    </section>
  );
}
