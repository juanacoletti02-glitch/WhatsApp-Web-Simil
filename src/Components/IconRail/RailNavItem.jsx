import "./RailNavItem.css";

export default function RailNavItem({ item, isActive }) {
  return (
    <li>
      <button
        type="button"
        className={`icon-btn${isActive ? " active" : ""}`}
        aria-label={item.label}
        title={item.label}
        aria-current={isActive ? "page" : undefined}
      >
        <i className={`bi ${item.icon}`} aria-hidden="true"></i>
      </button>
    </li>
  );
}
