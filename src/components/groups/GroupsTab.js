import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";

export default function GroupsTab({ currentUser, setActiveGroup }) {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const q = query(
      collection(db, "groups"),
      where("members", "array-contains", currentUser.uid)
    );

    const unsub = onSnapshot(q, snap => {
      setGroups(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => unsub();
  }, [currentUser.uid]);

  return (
    <div className="groups-tab">
      <h3>Groups</h3>

      {groups.map(g => (
        <div
          key={g.id}
          className="group-item"
          onClick={() => setActiveGroup(g)}
        >
          👥 {g.name}
        </div>
      ))}
    </div>
  );
}
