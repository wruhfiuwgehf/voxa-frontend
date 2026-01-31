// src/components/FindFriendModal.js
import { useState } from "react";
import { collection, query, where, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../../firebase/config";
import { useAuth } from "../../context/AuthContext";

export default function FindFriendModal({ close }) {
  const { user, username } = useAuth();
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  async function handleSearch() {
    setMessage("");

    if (!search) return;

    if (search === username) {
      setMessage("You can’t add yourself 💀");
      return;
    }

    const q = query(
      collection(db, "users"),
      where("username", "==", search)
    );

    const snap = await getDocs(q);

    if (snap.empty) {
      setMessage("User not found");
      return;
    }

    const target = snap.docs[0];

    await addDoc(collection(db, "friendRequests"), {
      fromUid: user.uid,
      fromUsername: username,
      toUid: target.id,
      status: "pending",
      createdAt: serverTimestamp(),
    });

    setMessage("Friend request sent ✅");
  }

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Find a Friend</h2>

        <input
          placeholder="Enter username"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>Send Request</button>

        {message && <p className="status-text">{message}</p>}
      </div>
    </div>
  );
}
