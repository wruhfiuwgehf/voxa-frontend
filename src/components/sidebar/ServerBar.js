import { useState } from "react";
import FindFriendModal from "./FindFriendModal";
import "../serverbar.css";

export default function ServerBar() {
  const [open, setOpen] = useState(false);
  const [friendOpen, setFriendOpen] = useState(false);

  return (
    <>
      <div className="serverbar">
        <div className="server-logo">V</div>

        <button className="server-plus" onClick={() => setOpen(true)}>
          +
        </button>
      </div>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create</h2>

            <button onClick={() => { setOpen(false); setFriendOpen(true); }}>
              🤝 Find a Friend
            </button>
            <button>👥 Make a Group</button>
            <button>🏰 Make a Server</button>
          </div>
        </div>
      )}

      {friendOpen && <FindFriendModal close={() => setFriendOpen(false)} />}
    </>
  );
}
