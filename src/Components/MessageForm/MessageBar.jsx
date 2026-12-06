import { useEffect, useRef } from "react";
import "./MessageBar.css";

export default function MessageBar({
  value,
  onChange,
  onSend,
  onTyping,
  isTyping,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend(e);
    }
  }

  return (
    <div className="message-bar">
      <button type="button" className="message-icon-btn" aria-label="Adjuntar">
        <i className="bi bi-plus-lg" aria-hidden="true"></i>
      </button>
      <button type="button" className="message-icon-btn" aria-label="Stickers">
        <i className="bi bi-sticky" aria-hidden="true"></i>
      </button>

      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          onTyping();
        }}
        onKeyDown={handleKeyDown}
        placeholder="Escribe un mensaje"
        aria-label="Escribe un mensaje"
      />

      {isTyping ? (
        <>
          <button type="button" className="message-icon-btn" aria-label="Mensaje temporal">
            <i className="bi bi-clock" aria-hidden="true"></i>
          </button>
          <button type="submit" className="message-send-btn" aria-label="Enviar mensaje">
            <i className="bi bi-send-fill" aria-hidden="true"></i>
          </button>
        </>
      ) : (
        <button type="button" className="message-icon-btn" aria-label="Mensaje de voz">
          <i className="bi bi-mic" aria-hidden="true"></i>
        </button>
      )}
    </div>
  );
}
