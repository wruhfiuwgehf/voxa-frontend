import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import FriendRequest from "./FriendRequest";
import "../components/sidepanel.css";

export default function SidePanel() {
  const { user } = useAuth();
  const [tab, setTab] = useState("friends");
  const [requests, setRequests] = useState([]);
  const [friends, setFriends] = useState([]);

  useEffect(() => {
    if (!user) return;

    // friend requests
    const reqQuery = query(
      collection(db, "friendRequests"),
      where("toUid", "==", user.uid),
      where("status", "==", "pending")
    );

    const unsubReq = onSnapshot(reqQuery, (snap) => {
      setRequests(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    // friends list
    const friendsQuery = collection(db, "friends", user.uid, "list");

    const unsubFriends = onSnapshot(friendsQuery, (snap) => {
      setFriends(snap.docs.map(d => d.data()));
    });

    return () => {
      unsubReq();
      unsubFriends();
    };
  }, [user]);

  return (
    <div className="sidepanel">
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

      <div className="panel-content">
        {tab === "friends" && (
          <>
            {requests.map(r => (
              <FriendRequest key={r.id} req={r} />
            ))}

            {friends.map(f => (
              <div key={f.uid} className="friend-request">
                <span>{user.data.username}</span>
              </div>
            ))}

            {requests.length === 0 && friends.length === 0 && (
              <div className="placeholder">
                No friends yet 
                <br />
                Click the +.
              </div>
            )}
          </>
        )}

        {tab === "groups" && (
          <div className="placeholder">No groups yet</div>
        )}
      </div>
    </div>
  );
}
