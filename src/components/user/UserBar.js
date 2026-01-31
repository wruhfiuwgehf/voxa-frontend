// src/components/UserBar.js
import "./userbar.css"
import { useAuth } from "../../context/AuthContext";

export default function UserBar() {
  const { username } = useAuth();

  return (
    <div className="userbar">
      <div className="status" />
      <span className="username">{username}</span>
    </div>
  );
}
