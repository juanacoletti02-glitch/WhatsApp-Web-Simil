import "./SidebarHeader.css";

export default function SidebarHeader() {
  return (
    <header className="sidebar-header">
      <div className="sidebar-top">
        <h1 className="sidebar-logo">WhatsApp</h1>
        <div className="sidebar-actions">
          <button type="button" className="sidebar-icon-btn" aria-label="Más opciones">
            <i className="bi bi-three-dots-vertical" aria-hidden="true"></i>
          </button>
          <button type="button" className="sidebar-add-btn" aria-label="Nuevo chat">
            <i className="bi bi-plus" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div className="sidebar-search">
        <i className="bi bi-search" aria-hidden="true"></i>
        <input type="text" placeholder="Buscar" aria-label="Buscar chats" />
      </div>

      <div className="sidebar-filters" role="group" aria-label="Filtros de chats">
        <button type="button" className="filter-chip active">Todos</button>
        <button type="button" className="filter-chip">No leídos</button>
        <button type="button" className="filter-chip">Favoritos</button>
        <button type="button" className="filter-chip">Grupos</button>
        <button type="button" className="filter-chip filter-chip-icon" aria-label="Más filtros">
          <i className="bi bi-plus-lg" aria-hidden="true"></i>
        </button>
      </div>

      <button type="button" className="archived-row">
        <span className="archived-left">
          <i className="bi bi-archive" aria-hidden="true"></i>
          <span>Archivados</span>
        </span>
        <span className="archived-count" aria-hidden="true"></span>
      </button>
    </header>
  );
}
