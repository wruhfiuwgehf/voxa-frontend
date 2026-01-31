import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { auth, db } from "../../firebase/config";
import FriendRequest from "./FriendRequest";
import "./SidePanel.css";

export default function SidePanel({ onFriendClick }) {
  const [tab, setTab] = useState("friends");
  const [friends, setFriends] = useState([]);
  const [requests, setRequests] = useState([]);
  const [uid, setUid] = useState(null);

  // 🔐 DIRECT AUTH LISTENER (DO NOT TRUST CONTEXT HERE)
  useEffect(() => {
    const unsub = auth.onAuthStateChanged(user => {
      if (user) setUid(user.uid);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!uid) return;

    // 👥 FRIENDS
    const friendsRef = collection(db, "friends", uid, "list");
    const unsubFriends = onSnapshot(friendsRef, snap => {
      setFriends(snap.docs.map(d => d.data()));
    });

    // 📩 FRIEND REQUESTS (FILTERED CORRECTLY)
    const reqQuery = query(
      collection(db, "friendRequests"),
      where("toUid", "==", uid)
    );

    const unsubReq = onSnapshot(reqQuery, snap => {
      setRequests(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubFriends();
      unsubReq();
    };
  }, [uid]);

  return (
    <div className="sidepanel">

      {/* TABS */}
      <div className="tabs">
        <button
          className={tab === "friends" ? "active" : ""}
          onClick={() => setTab("friends")}
        >
          Friends
        </button>
        <button
          className={tab === "groups" ? "active" : ""}
          onClick={() => setTab("groups")}
        >
          Groups
        </button>
      </div>

      {/* CONTENT */}
      <div className="panel-content">

        {tab === "friends" && (
          <>
            {/* FRIEND REQUESTS */}
            {requests.map(r => (
              <FriendRequest
                key={r.id}
                req={r}
                currentUserId={uid}
              />
            ))}

            {/* FRIEND LIST */}
            {friends.map(f => (
              <button
                key={f.uid}
                className="friend-item"
                onClick={() => onFriendClick(f)}
              >
                {f.username}
              </button>
            ))}

            {friends.length === 0 && requests.length === 0 && (
              <div className="placeholder">
                No friends yet 😔
              </div>
            )}
          </>
        )}

        {tab === "groups" && (
          <div className="placeholder">
            Groups coming soon 👀
          </div>
        )}
      </div>
    </div>
  );
}
