import "./FriendsList.css";

export default function FriendsList({ friends, onFriendClick }) {
  return (
    <div className="friends-list">
      {friends.map((friend) => (
        <div
          key={friend.uid}
          className="friend"
          onClick={() => onFriendClick(friend)}
        >
          {friend.username}
        </div>
      ))}
    </div>
  );
}
