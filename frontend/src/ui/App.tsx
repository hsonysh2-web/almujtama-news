import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Ticker from "./Ticker";
import LoginModal from "./LoginModal";

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [showLogin, setShowLogin] = useState(false);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <Header user={user} onLoginClick={() => setShowLogin(true)} onLogout={logout} />
      <Ticker />
      <div style={{ paddingTop: 18 }}>
        <Outlet />
      </div>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={setUser} />}
    </>
  );
}
