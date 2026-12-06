import { useState } from "react";
import MessageBar from "./MessageBar";
import "./MessageForm.css";

export default function MessageForm({ onSendMessage }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const isTyping = message.trim().length > 0;

  function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim()) {
      setError("Escribí un mensaje antes de enviar.");
      return;
    }
    onSendMessage(message);
    setMessage("");
    setError("");
  }

  return (
    <div className="message-form-wrap">
      <form onSubmit={handleSubmit} className="message-form">
        <MessageBar
          value={message}
          onChange={(value) => {
            setMessage(value);
            if (error) setError("");
          }}
          onSend={handleSubmit}
          onTyping={() => {}}
          isTyping={isTyping}
        />
        {error && <p role="alert" className="form-error">{error}</p>}
      </form>
    </div>
  );
}
