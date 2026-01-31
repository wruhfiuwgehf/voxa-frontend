import { collection, deleteDoc, doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import "./FriendRequest.css";

export default function FriendRequests({ requests, currentUser }) {
  const handleAccept = async (request) => {
    if (!request?.fromId || !currentUser?.uid) return;

    // add friend to current user
    await setDoc(
      doc(db, "users", currentUser.uid, "friends", request.fromId),
      {
        uid: request.fromId,
        username: request.fromUsername,
        createdAt: Date.now(),
      }
    );

    // add current user to sender's friends
    await setDoc(
      doc(db, "users", request.fromId, "friends", currentUser.uid),
      {
        uid: currentUser.uid,
        username: currentUser.username,
        createdAt: Date.now(),
      }
    );

    // delete request
    await deleteDoc(
      doc(db, "users", currentUser.uid, "friendRequests", request.id)
    );
  };

  const handleDecline = async (request) => {
    await deleteDoc(
      doc(db, "users", currentUser.uid, "friendRequests", request.id)
    );
  };

  return (
    <div className="friend-requests">
      {requests.map((request) => (
        <div className="friend-request" key={request.id}>
          <span>{request.fromUsername}</span>

          <div className="actions">
            <button onClick={() => handleAccept(request)}>Accept</button>
            <button onClick={() => handleDecline(request)}>Decline</button>
          </div>
        </div>
      ))}
    </div>
  );
}
