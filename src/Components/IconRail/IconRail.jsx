import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import RailNavItem from "./RailNavItem";
import RailProfileButton from "./RailProfileButton";
import "./IconRail.css";

const items = [
  { id: "chats", label: "Chats", icon: "bi-chat-dots-fill" },
  { id: "calls", label: "Llamadas", icon: "bi-telephone" },
  { id: "status", label: "Estados", icon: "bi-circle" },
  { id: "channels", label: "Canales", icon: "bi-megaphone" },
  { id: "communities", label: "Comunidades", icon: "bi-people" },
  { id: "meta", label: "Meta", icon: "bi-meta" },
];

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function IconRail({ onOpenProfile }) {
  const { user } = useContext(AuthContext);
  const initials = getInitials(user?.username);

  return (
    <aside className="icon-rail" aria-label="Navegación principal">
      <nav>
        <ul>
          {items.map((item) => (
            <RailNavItem key={item.id} item={item} isActive={item.id === "chats"} />
          ))}
        </ul>
      </nav>
      <RailProfileButton initials={initials} onClick={onOpenProfile} />
    </aside>
  );
}
