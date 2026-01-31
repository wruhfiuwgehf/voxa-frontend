import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleLogin = async () => {
    setError("");

    try {
      let email = identifier;

      // Username login
      if (!identifier.includes("@")) {
        const q = query(
          collection(db, "users"),
          where("username", "==", identifier)
        );
        const snap = await getDocs(q);

        if (snap.empty) {
          setError("User not found");
          return;
        }

        email = snap.docs[0].data().email;
      }

      await signInWithEmailAndPassword(auth, email, password);
      nav("/dashboard");
    } catch {
      setError("Invalid email / username or password");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-title">Welcome Back</div>

        <input
          placeholder="Email or Username"
          value={identifier}
          onChange={e => setIdentifier(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        {error && <div className="auth-error">{error}</div>}
      </div>
    </div>
  );
}
