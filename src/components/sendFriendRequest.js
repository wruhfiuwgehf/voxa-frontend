import { db } from "../../firebase/config";
import {
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp
} from "firebase/firestore";
import "./FriendRequest.css";

export default function FriendRequest({ req, currentUserId }) {
  const handleAccept = async () => {
    if (!req?.from || !currentUserId) {
      console.error("Missing IDs", req, currentUserId);
      return;
    }

    try {
      // add friend to CURRENT USER
      await setDoc(
        doc(db, "friends", currentUserId, "list", req.from),
        {
          uid: req.from,
          username: req.fromUsername,
          createdAt: serverTimestamp()
        }
      );

      // add current user to FRIEND
      await setDoc(
        doc(db, "friends", req.from, "list", currentUserId),
        {
          uid: currentUserId,
          username: req.toUsername, // <-- MUST EXIST
          createdAt: serverTimestamp()
        }
      );

      // delete request
      await deleteDoc(doc(db, "friendRequests", req.id));

    } catch (err) {
      console.error("Accept failed:", err);
    }
  };

  const handleDecline = async () => {
    await deleteDoc(doc(db, "friendRequests", req.id));
  };

  return (
    <div className="friend-request">
      <span>{req.fromUsername}</span>

      <div className="friend-request-buttons">
        <button className="accept-btn" onClick={handleAccept}>
          Accept
        </button>
        <button className="decline-btn" onClick={handleDecline}>
          Decline
        </button>
      </div>
    </div>
  );
}
