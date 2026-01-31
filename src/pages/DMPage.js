import { useParams } from "react-router-dom";

export default function DMPage() {
  const { uid } = useParams();

  return (
    <div className="dm-page">
      <div className="dm-header">
        DM with <span>{uid}</span>
      </div>

      <div className="dm-messages">
        (messages coming next 👀)
      </div>
    </div>
  );
}
