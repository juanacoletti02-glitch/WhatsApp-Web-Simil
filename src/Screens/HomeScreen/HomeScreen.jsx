import { useContext, useState } from "react";
import { Navigate, useParams } from "react-router";
import ChatPanel from "../../Components/ChatPanel/ChatPanel";
import IconRail from "../../Components/IconRail/IconRail";
import Sidebar from "../../Components/Sidebar/Sidebar";
import { AuthContext } from "../../Context/AuthContext";
import "./HomeScreen.css";

export default function HomeScreen() {
  const { user } = useContext(AuthContext);
  const { contact_id } = useParams();
  const [view, setView] = useState("chats");
  const hasChatSelected = Boolean(contact_id);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className={`app-layout${hasChatSelected ? " chat-open" : ""}`}>
      <IconRail onOpenProfile={() => setView("settings")} />
      <Sidebar view={view} onBack={() => setView("chats")} />
      <ChatPanel />
    </div>
  );
}