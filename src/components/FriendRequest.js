import React from "react";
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
    try {
      // ✅ add requester to current user's friends
      await setDoc(
        doc(db, "friends", currentUserId, "list", req.from),
        {
          uid: req.from,
          username: req.fromUsername,
          createdAt: serverTimestamp()
        }
      );

      // ✅ add current user to requester's friends
      await setDoc(
        doc(db, "friends", req.from, "list", currentUserId),
        {
          uid: currentUserId,
          username: req.toUsername || "Unknown",
          createdAt: serverTimestamp()
        }
      );

      // ✅ remove friend request
      await deleteDoc(doc(db, "friendRequests", req.id));

      console.log("✅ Friend request accepted");
    } catch (err) {
      console.error("❌ Accept failed:", err);
    }
  };

  const handleDecline = async () => {
    try {
      await deleteDoc(doc(db, "friendRequests", req.id));
    } catch (err) {
      console.error("❌ Decline failed:", err);
    }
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
