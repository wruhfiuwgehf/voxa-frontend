import { useEffect, useState, useRef } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "../../firebase/config";
import "./GroupView.css";

export default function GroupView({ group, currentUser }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  // 🔄 LISTEN TO GROUP MESSAGES
  useEffect(() => {
    if (!group?.id) return;

    const q = query(
      collection(db, "groups", group.id, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsub = onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return unsub;
  }, [group]);

  // ⬇️ AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 📤 SEND
  const sendMessage = async e => {
    e.preventDefault();
    if (!text.trim()) return;

    await addDoc(collection(db, "groups", group.id, "messages"), {
      text,
      senderUid: currentUser.uid,
      senderUsername: currentUser.displayName || "You",
      createdAt: serverTimestamp()
    });

    setText("");
  };

  return (
    <div className="group-view">
      <div className="group-header">
        #{group.name}
      </div>

      <div className="group-messages">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`group-message ${
              msg.senderUid === currentUser.uid ? "own" : ""
            }`}
          >
            <div className="group-username">
              {msg.senderUid === currentUser.uid ? "You" : msg.senderUsername}
            </div>

            <div className="group-text">{msg.text}</div>

            <div className="group-timestamp">
              {msg.createdAt?.toDate().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              })}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form className="group-input" onSubmit={sendMessage}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={`Message #${group.name}`}
        />
        <button type="submit">➤</button>
      </form>
    </div>
  );
}
