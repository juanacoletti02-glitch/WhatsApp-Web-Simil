import "./RailProfileButton.css";

export default function RailProfileButton({ initials, onClick }) {
  return (
    <button
      type="button"
      className="rail-profile"
      onClick={onClick}
      aria-label="Perfil y ajustes"
      title="Perfil y ajustes"
    >
      <span className="rail-avatar" aria-hidden="true">{initials}</span>
    </button>
  );
}
