import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api";

export default function Layout() {
  const navigate = useNavigate();
  const [coins, setCoins] = useState(0);
  const user = JSON.parse(localStorage.getItem("ufcu_user") || "null");

  async function refreshWallet() {
    try {
      const res = await API.get("/api/wallet");
      setCoins(res.data.data.balance);
    } catch {}
  }

  useEffect(() => {
    refreshWallet();
    const interval = setInterval(refreshWallet, 10000);
    return () => clearInterval(interval);
  }, []);

  function logout() {
    localStorage.removeItem("ufcu_token");
    localStorage.removeItem("ufcu_user");
    navigate("/login");
  }

  const navStyle = ({ isActive }) =>
    `px-4 py-2 rounded-xl font-semibold transition ${
      isActive
        ? "bg-gradient-to-r from-[#1b2a44] to-[#0e1624] text-[#f5c542] border border-[#d4a017]"
        : "bg-[#111827] border border-[#1f2a3a] text-gray-400"
    }`;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <header className="flex justify-between items-center p-4 mb-4 rounded-2xl bg-gradient-to-r from-[#0b1220] to-[#131c2e] border border-[#1f2a3a]">
        <div className="flex items-center gap-2 font-extrabold tracking-wide text-lg">
          <span>⚽</span>
          <span>
            Ultimate <span className="gold-text">Card Universe</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-full bg-[#0a101a] border border-[#d4a017] font-bold gold-text">
            🪙 {coins}
          </div>
          <button
            onClick={logout}
            className="text-xs px-3 py-2 rounded-lg bg-[#1a2438] border border-[#1f2a3a] hover:bg-[#22314b]"
          >
            Logout
          </button>
        </div>
      </header>

      <nav className="flex gap-2 mb-4 flex-wrap">
        <NavLink to="/packs" className={navStyle}>🎁 Packs</NavLink>
        <NavLink to="/collection" className={navStyle}>🃏 Collection</NavLink>
        <NavLink to="/spin" className={navStyle}>🎡 Daily Spin</NavLink>
        <NavLink to="/leaderboard" className={navStyle}>🏆 Leaderboard</NavLink>
      </nav>

      <Outlet context={{ refreshWallet }} />
    </div>
  );
}