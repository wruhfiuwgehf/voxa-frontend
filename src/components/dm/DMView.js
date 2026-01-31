import { useEffect, useState, useRef } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  doc,
  getDoc,
  setDoc
} from "firebase/firestore";
import { db } from "../../firebase/config";
import "./DMView.css";

const EMOJIS = [
  "😂","❤️","😭","🤣","😊","😍","🥺","😎","👍","🙏","😤","😏","💀","👀","💯","🔥",
  "😡","🤯","😅","😌","😁","😆","🤔","😬","😢","😮","😴","😜","🤨","😐","😋",
  "🤝","👌","✨","🎉","🫶","😔","😇","😃","😄","😒","😞","😝","🤪","😳","🥰",
  "🤗","😕","😩","😫","🥲","😠","😱","🤡","👏","🙌","🥴","😮‍💨","🤓","😑",
  "😵","👑","💖","💔","🥳","🐶","🐱","🍕","🎮","🚀","🌟"
];

export default function DMView({ dmId, currentUser, friend }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    if (!dmId) return;

    const dmRef = doc(db, "dms", dmId);

    const initDM = async () => {
      const snap = await getDoc(dmRef);
      if (!snap.exists()) {
        await setDoc(dmRef, {
          members: [currentUser.uid, friend.uid],
          createdAt: serverTimestamp()
        });
      }
    };

    initDM();

    const q = query(
      collection(db, "dms", dmId, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsub = onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return unsub;
  }, [dmId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async e => {
    e.preventDefault();
    if (!text.trim()) return;

    await addDoc(collection(db, "dms", dmId, "messages"), {
      text,
      senderUid: currentUser.uid,
      senderUsername: currentUser.displayName || "You",
      createdAt: serverTimestamp()
    });

    setText("");
    setShowEmojis(false);
  };

  return (
    <div className="dm-view">

      <div className="dm-header">@{friend.username}</div>

      <div className="dm-messages">
        {messages.map(msg => {
          const isOwn = msg.senderUid === currentUser.uid;

          return (
            <div key={msg.id} className={`dm-row ${isOwn ? "own" : ""}`}>
              <div className="dm-username">
                {isOwn ? "You" : friend.username}
              </div>

              <div className={`dm-message ${isOwn ? "own" : ""}`}>
                {msg.text}
              </div>

              <div className="dm-timestamp">
                {msg.createdAt?.toDate().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {showEmojis && (
        <div className="emoji-picker">
          {EMOJIS.map(e => (
            <button key={e} onClick={() => setText(t => t + e)}>
              {e}
            </button>
          ))}
        </div>
      )}

      <form className="dm-input" onSubmit={sendMessage}>
        <button
          type="button"
          className="emoji-btn"
          onClick={() => setShowEmojis(v => !v)}
        >
          😀
        </button>

        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={`Message @${friend.username}`}
        />

        <button className="send-btn">➤</button>
      </form>
    </div>
  );
}
