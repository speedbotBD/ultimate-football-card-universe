import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import API from "../api";

export default function Spin() {
  const { refreshWallet } = useOutletContext();
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSpin() {
    setSpinning(true);
    setMessage("");
    try {
      const res = await API.post("/api/spin/daily");
      setMessage(`🎉 আপনি ${res.data.data.rewardCoins} কয়েন জিতেছেন!`);
      await refreshWallet();
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Spin failed"));
    } finally {
      setSpinning(false);
    }
  }

  return (
    <div className="flex justify-center">
      <div className="p-8 rounded-2xl bg-gradient-to-b from-[#111827] to-[#0e1624] border border-[#1f2a3a] text-center max-w-md w-full">
        <h3 className="text-2xl font-extrabold gold-text mb-2">🎡 Daily Free Spin</h3>
        <p className="text-sm text-gray-400 mb-4">
          প্রতিদিন একবার ফ্রি স্পিন • ১০–৫০০ কয়েন
        </p>
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="btn-gold text-lg px-8 py-3"
        >
          {spinning ? "Spinning..." : "Spin Now"}
        </button>
        {message && <p className="mt-4 font-bold">{message}</p>}
      </div>
    </div>
  );
}