import React, { useEffect, useState } from "react";
import FriendRequest from "../sidebar/FriendRequest";
import "./FriendsTab.css";
import { db } from "../../firebase/config";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function FriendsTab({ currentUserId, onFriendClick = () => {} }) {
  const [friends, setFriends] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (!currentUserId) return;

    // --- Friend Requests ---
    const reqQuery = query(
      collection(db, "friendRequests"),
      where("to", "==", currentUserId)
    );

    const unsubscribeRequests = onSnapshot(reqQuery, (snapshot) => {
      const data = snapshot.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(r => r.status === "pending"); // only pending requests
      setRequests(data);
    });

    // --- Friends (fetch from subcollection "list") ---
    const friendsCol = collection(db, "friends", currentUserId, "list");
    const unsubscribeFriends = onSnapshot(friendsCol, (snapshot) => {
      const data = snapshot.docs.map(d => d.data());
      setFriends(data);
    });

    return () => {
      unsubscribeRequests();
      unsubscribeFriends();
    };
  }, [currentUserId]);

  return (
    <div className="friends-tab">

      {/* Friend Requests */}
      {requests.map(req => (
        <FriendRequest key={req.id} req={req} currentUserId={currentUserId} />
      ))}

      {/* Friends */}
      {friends.map(friend => (
        <button
          key={friend.uid}
          className="friend-item"
          onClick={() => onFriendClick(friend)}
        >
          {friend.username || friend.uid}
        </button>
      ))}

      {!friends.length && !requests.length && (
        <div className="placeholder">
          No friends yet
          <br />click the +<br />
        </div>
      )}
    </div>
  );
}
