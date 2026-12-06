import { useContext } from "react";
import { useNavigate } from "react-router";
import ContactList from "../ContactList/ContactList";
import { AuthContext } from "../../Context/AuthContext";
import SidebarHeader from "./SidebarHeader";
import SettingsView from "./SettingsView";
import "./Sidebar.css";

export default function Sidebar({ view = "chats", onBack }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  if (view === "settings") {
    return <SettingsView user={user} onBack={onBack} onLogout={handleLogout} />;
  }

  return (
    <aside className="sidebar" aria-label="Lista de chats">
      <SidebarHeader />
      <div className="sidebar-content">
        <ContactList />
      </div>
    </aside>
  );
}
