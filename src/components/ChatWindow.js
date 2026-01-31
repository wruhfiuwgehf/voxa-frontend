import MessageInput from "./MessageInput";

export default function ChatWindow() {
  return (
    <div className="chat">
      <div className="messages">
        <p><strong>VoxaBot:</strong> Welcome to Voxa 3.0 💜💛</p>
      </div>
      <MessageInput />
    </div>
  );
}
