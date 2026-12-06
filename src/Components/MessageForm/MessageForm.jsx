import { useState } from "react";
import MessageBar from "./MessageBar";
import "./MessageForm.css";

export default function MessageForm({ onSendMessage }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const hasMessage = message.trim().length > 0;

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

  function handleChange(event) {
    setMessage(event.target.value);
    if (error) setError("");
  }

  return (
    <div className="message-form-wrap">
      <form onSubmit={handleSubmit} className="message-form">
        <label htmlFor="message" className="visually-hidden">Mensaje</label>
        <MessageBar message={message} hasMessage={hasMessage} onChange={handleChange} />
        {error && <p role="alert" className="form-error">{error}</p>}
      </form>
    </div>
  );
}
