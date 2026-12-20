import { useEffect, useState } from "react";
import API from "../api";

export default function Leaderboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/api/leaderboard/collection");
        setRows(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p className="text-center py-10">Loading leaderboard...</p>;

  return (
    <div className="p-4 rounded-2xl bg-[#0e1624] border border-[#1f2a3a]">
      <h3 className="text-2xl font-extrabold gold-text mb-4">🏆 Collection Leaderboard</h3>
      {rows.length === 0 ? (
        <p className="text-gray-500">কোনো ডেটা নেই</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-xs uppercase">
              <th className="text-left py-2">#</th>
              <th className="text-left py-2">Player</th>
              <th className="text-left py-2">Cards</th>
              <th className="text-left py-2">Power</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.userId} className="border-t border-[#1f2a3a]">
                <td className="py-2 font-extrabold gold-text">#{i + 1}</td>
                <td className="py-2">{r.username}</td>
                <td className="py-2">{r.cardCount}</td>
                <td className="py-2 gold-text font-extrabold">{r.totalPower}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}