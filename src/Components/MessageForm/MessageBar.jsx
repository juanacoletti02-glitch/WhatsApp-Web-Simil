import "./MessageBar.css";

export default function MessageBar({
  message,
  hasMessage,
  onChange,
  onSubmitHint,
}) {
  return (
    <div className="message-bar">
      <button type="button" className="message-icon-btn" aria-label="Adjuntar" title="Adjuntar">
        <i className="bi bi-plus-lg" aria-hidden="true"></i>
      </button>
      <button type="button" className="message-icon-btn" aria-label="Emojis, gifs, stickers" title="Emojis, gifs, stickers">
        <i className="bi bi-emoji-smile" aria-hidden="true"></i>
      </button>

      <input
        id="message"
        type="text"
        value={message}
        onChange={onChange}
        placeholder="Escribí un mensaje"
        autoComplete="off"
      />

      {hasMessage ? (
        <>
          <button type="button" className="message-icon-btn" aria-label="Programar mensaje" title="Programar mensaje">
            <i className="bi bi-clock" aria-hidden="true"></i>
          </button>
          <button type="submit" className="message-send-btn" aria-label="Enviar" title="Enviar" onClick={onSubmitHint}>
            <i className="bi bi-send-fill" aria-hidden="true"></i>
          </button>
        </>
      ) : (
        <button type="button" className="message-icon-btn" aria-label="Grabar audio" title="Grabar audio">
          <i className="bi bi-mic" aria-hidden="true"></i>
        </button>
      )}
    </div>
  );
}
