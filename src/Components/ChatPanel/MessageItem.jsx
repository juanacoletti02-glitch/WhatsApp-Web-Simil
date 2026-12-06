import "./MessageItem.css";

function getTime(fecha) {
  if (!fecha) return "";
  const match = fecha.match(/(\d{1,2}:\d{2})/);
  return match ? match[1] : fecha;
}

export default function MessageItem({ message }) {
  const isMine = message.autor === "YO";

  return (
    <article className={`message${isMine ? " mine" : ""}`}>
      <p>{message.contenido}</p>
      <div className="message-meta">
        <span className="message-time">{getTime(message.fecha)}</span>
        {isMine && (
          <i className="bi bi-check2-all message-ticks" aria-label="Enviado" title="Enviado"></i>
        )}
      </div>
    </article>
  );
}
