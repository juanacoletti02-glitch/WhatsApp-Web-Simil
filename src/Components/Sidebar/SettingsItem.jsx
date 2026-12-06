import "./SettingsItem.css";

export default function SettingsItem({ icon, title, description, danger = false, onClick }) {
  return (
    <li>
      <button type="button" className={`settings-item${danger ? " danger" : ""}`} onClick={onClick}>
        <span className="settings-item-icon">
          <i className={`bi ${icon}`} aria-hidden="true"></i>
        </span>
        <span className="settings-item-text">
          <strong>{title}</strong>
          {description && <small>{description}</small>}
        </span>
      </button>
    </li>
  );
}
