import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase/config";

import ServerBar from "../components/sidebar/ServerBar";
import SidePanel from "../components/sidebar/SidePanel";
import UserBar from "../components/user/UserBar";
import DMView from "../components/dm/DMView";

import { getDMId } from "../utils/getDMId";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);

  const [activeDM, setActiveDM] = useState(null);

  // 🔐 AUTH + USER DATA
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async currentUser => {
      if (!currentUser) return;

      setUser(currentUser);

      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (snap.exists()) {
        setUserData(snap.data());
      }
    });

    return unsub;
  }, []);

  if (!user || !userData) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <div className="dashboard">
      
      {/* 🧱 SERVER BAR */}
      <ServerBar />

      {/* 📂 SIDE PANEL */}
      <SidePanel
        onFriendClick={(friend) => {
          setActiveDM({
            dmId: getDMId(user.uid, friend.uid),
            friend
          });
        }}
      />

      {/* 💬 MAIN PANEL */}
      <div className="main-panel">
        {activeDM ? (
          <DMView
            dmId={activeDM.dmId}
            currentUser={user}
            friend={activeDM.friend}
          />
        ) : (
          <div className="empty-chat">
            Select a friend to start chatting 💬
          </div>
        )}
      </div>

      {/* 👤 USER BAR */}
      <UserBar
        username={userData.username}
        uid={user.uid}
      />
    </div>
  );
}
