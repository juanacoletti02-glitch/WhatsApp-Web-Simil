import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import ContactList from "../ContactList/ContactList";
import { AuthContext } from "../../Context/AuthContext";
import SidebarHeader from "./SidebarHeader";
import SettingsView from "./SettingsView";
import "./Sidebar.css";

export default function Sidebar({ view = "chats", onBack }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const contentRef = useRef(null);
  const [thumb, setThumb] = useState({ height: 0, top: 0, visible: false });

  useEffect(() => {
    if (view !== "chats") return;
    const el = contentRef.current;
    if (!el) return;

    function update() {
      const { scrollHeight, clientHeight, scrollTop } = el;
      if (scrollHeight <= clientHeight + 1) {
        setThumb({ height: 0, top: 0, visible: false });
        return;
      }
      const maxThumb = 72;
      const minThumb = 32;
      const height = Math.max(minThumb, Math.min(maxThumb, (clientHeight / scrollHeight) * clientHeight));
      const maxTop = clientHeight - height;
      const top = maxTop <= 0 ? 0 : (scrollTop / (scrollHeight - clientHeight)) * maxTop;
      setThumb({ height, top, visible: true });
    }

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [view]);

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
      <div className="sidebar-scroll">
        <div className="sidebar-content" ref={contentRef}>
          <ContactList />
        </div>
        {thumb.visible && (
          <div className="sidebar-scrollbar" aria-hidden="true">
            <div
              className="sidebar-scrollbar-thumb"
              style={{ height: `${thumb.height}px`, top: `${thumb.top}px` }}
            />
          </div>
        )}
      </div>
    </aside>
  );
}
