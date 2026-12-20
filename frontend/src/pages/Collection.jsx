import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import API from "../api";

const rarityColors = {
  Common: "bg-slate-500 text-white",
  Rare: "bg-blue-500 text-white",
  Epic: "bg-purple-500 text-white",
  Legendary: "bg-amber-500 text-black",
  Showtime: "bg-pink-500 text-white",
  Iconic: "bg-gradient-to-r from-yellow-200 to-amber-500 text-black",
};

export default function Collection() {
  const { refreshWallet } = useOutletContext();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCollection() {
    setLoading(true);
    try {
      const res = await API.get("/api/collection");
      setCards(res.data.data);
    } catch (err) {
      setError("Failed to load collection");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCollection();
  }, []);

  async function upgradeCard(cardId) {
    setError("");
    try {
      await API.post(`/api/collection/${cardId}/upgrade`, { useToken: false });
      await refreshWallet();
      await loadCollection();
    } catch (err) {
      setError(err.response?.data?.message || "Upgrade failed");
    }
  }

  async function releaseCard(cardId) {
    if (!window.confirm("Release this card? You will get coins but lose the card.")) return;
    setError("");
    try {
      await API.post(`/api/collection/${cardId}/release`);
      await refreshWallet();
      await loadCollection();
    } catch (err) {
      setError(err.response?.data?.message || "Release failed");
    }
  }

  if (loading) return <p className="text-center py-10">Loading collection...</p>;

  const totalPower = cards.reduce((sum, c) => sum + c.currentOVR, 0);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-4 rounded-xl bg-[#0e1624] border border-[#1f2a3a]">
          <div className="text-xs text-gray-400">Total Cards</div>
          <div className="text-2xl font-extrabold gold-text">{cards.length}</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0e1624] border border-[#1f2a3a]">
          <div className="text-xs text-gray-400">Collection Power</div>
          <div className="text-2xl font-extrabold gold-text">{totalPower}</div>
        </div>
      </div>

      {error && <p className="text-red-400 text-center mb-3">{error}</p>}

      {cards.length === 0 ? (
        <p className="text-center text-gray-500">কালেকশন খালি। Pack খুলে কার্ড নিন!</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {cards.map((card) => (
            <div
              key={card._id}
              className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#121c2e] to-[#0a111d] border border-[#1f2a3a] relative text-center"
            >
              <span
                className={`absolute top-2 left-2 text-[10px] font-extrabold px-2 py-1 rounded ${rarityColors[card.player.rarity] || "bg-gray-600"}`}
              >
                {card.player.rarity}
              </span>
              <span className="absolute top-2 right-2 text-sm font-extrabold px-2 py-1 rounded bg-[#0a0f18]/80 border border-[#d4a017] gold-text">
                {card.currentOVR}
              </span>
              <img
                src={card.player.image}
                alt={card.player.name}
                className="w-full h-44 object-cover bg-[#0a0f18]"
              />
              <div className="font-extrabold text-sm mt-2">{card.player.name}</div>
              <div className="text-xs text-gray-400 mb-2">
                {card.player.position} • Lv.{card.upgradeLevel}
              </div>
              <div className="flex gap-2 px-2 pb-3">
                <button
                  onClick={() => upgradeCard(card._id)}
                  className="flex-1 text-xs py-2 rounded-lg font-bold bg-green-600 hover:bg-green-500"
                >
                  Upgrade
                </button>
                <button
                  onClick={() => releaseCard(card._id)}
                  className="flex-1 text-xs py-2 rounded-lg font-bold bg-red-600 hover:bg-red-500"
                >
                  Release
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}