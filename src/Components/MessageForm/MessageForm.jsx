import { useState } from "react";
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

        <div className="message-bar">
          <button type="button" className="message-icon-btn" aria-label="Adjuntar" title="Adjuntar">
            <i className="bi bi-plus-lg" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="message-icon-btn"
            aria-label="Emojis, gifs, stickers"
            title="Emojis, gifs, stickers"
          >
            <i className="bi bi-emoji-smile" aria-hidden="true"></i>
          </button>

          <input
            id="message"
            type="text"
            value={message}
            onChange={handleChange}
            placeholder="Escribí un mensaje"
            autoComplete="off"
          />

          {hasMessage ? (
            <>
              <button
                type="button"
                className="message-icon-btn"
                aria-label="Programar mensaje"
                title="Programar mensaje"
              >
                <i className="bi bi-clock" aria-hidden="true"></i>
              </button>
              <button type="submit" className="message-send-btn" aria-label="Enviar" title="Enviar">
                <i className="bi bi-send-fill" aria-hidden="true"></i>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="message-icon-btn"
              aria-label="Grabar audio"
              title="Grabar audio"
            >
              <i className="bi bi-mic" aria-hidden="true"></i>
            </button>
          )}
        </div>

        {error && <p role="alert" className="form-error">{error}</p>}
      </form>
    </div>
  );
}
