import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import API from "../api";

export default function Packs() {
  const { refreshWallet } = useOutletContext();
  const [packs, setPacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function loadPacks() {
    try {
      const res = await API.get("/api/packs");
      const active = res.data.data.filter((p) => p.published && !p.isDisabled);
      setPacks(active);
    } catch (err) {
      setError("Failed to load packs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPacks();
  }, []);

  async function openPack(packId) {
    setOpening(true);
    setError("");
    try {
      const res = await API.post(`/api/packs/${packId}/open`);
      setResult(res.data.data);
      await refreshWallet();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to open pack");
    } finally {
      setOpening(false);
    }
  }

  if (loading) return <p className="text-center py-10">Loading packs...</p>;

  return (
    <div>
      {error && <p className="text-red-400 text-center mb-3">{error}</p>}

      {packs.length === 0 ? (
        <p className="text-center text-gray-500">কোনো pack পাওয়া যায়নি।</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {packs.map((pack) => (
            <div
              key={pack._id}
              onClick={() => !opening && openPack(pack._id)}
              className="cursor-pointer p-4 rounded-2xl bg-gradient-to-b from-[#111827] to-[#0e1624] border border-[#1f2a3a] hover:border-[#d4a017] hover:-translate-y-1 transition"
            >
              {pack.coverImage ? (
                <img
                  src={pack.coverImage}
                  alt={pack.name}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
              ) : (
                <div className="w-full h-40 rounded-xl mb-3 bg-[#0a0f18] flex items-center justify-center text-5xl">
                  🎁
                </div>
              )}
              <div className="font-extrabold gold-text text-lg">{pack.name}</div>
              <div className="text-xs text-gray-400 mb-2">{pack.description}</div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Cards: {pack.cards.length}</span>
                <span className="gold-text font-bold">🪙 {pack.spinCost}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {result && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="max-w-sm w-full p-6 rounded-2xl bg-gradient-to-b from-[#132038] to-[#0a111d] border border-[#d4a017] text-center">
            <h2 className="text-2xl font-extrabold gold-text mb-3">🎉 Pack Opened!</h2>
            <img
              src={result.player.image}
              alt={result.player.name}
              className="w-44 h-52 object-cover rounded-xl mx-auto border-2 border-[#f5c542]"
            />
            <div className="mt-3 text-sm inline-block px-3 py-1 rounded-lg bg-[#0a0f18] border border-[#d4a017] gold-text font-bold">
              {result.player.rarity}
            </div>
            <div className="mt-2 text-xl font-extrabold">{result.player.name}</div>
            <div className="text-xs text-gray-400">
              {result.player.position} • {result.player.club} • {result.player.country}
            </div>
            <div className="mt-2 text-md">
              OVR <span className="gold-text font-bold">{result.userCard.currentOVR}</span>
            </div>
            <button
              onClick={() => setResult(null)}
              className="mt-4 w-full btn-gold"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}