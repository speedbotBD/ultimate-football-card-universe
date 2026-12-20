import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (mode === "register") {
        await API.post("/api/auth/register", { username, email, password });
      }
      const res = await API.post("/api/auth/login", { email, password });
      localStorage.setItem("ufcu_token", res.data.data.token);
      localStorage.setItem("ufcu_user", JSON.stringify(res.data.data.user));
      navigate("/packs");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md p-6 rounded-2xl bg-gradient-to-b from-[#111827] to-[#0e1624] border border-[#1f2a3a]">
        <div className="text-center text-2xl font-extrabold mb-4">
          ⚽ Ultimate <span className="gold-text">Card Universe</span>
        </div>

        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={() => setMode("login")}
            className={`px-4 py-2 rounded-xl font-semibold ${
              mode === "login"
                ? "bg-[#1b2a44] gold-text border border-[#d4a017]"
                : "bg-[#111827] text-gray-400 border border-[#1f2a3a]"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`px-4 py-2 rounded-xl font-semibold ${
              mode === "register"
                ? "bg-[#1b2a44] gold-text border border-[#d4a017]"
                : "bg-[#111827] text-gray-400 border border-[#1f2a3a]"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "register" && (
            <div>
              <label className="text-xs text-gray-400">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mt-1 p-2 rounded-lg bg-[#0a111d] border border-[#1f2a3a] focus:border-[#d4a017] outline-none"
                required
              />
            </div>
          )}

          <div>
            <label className="text-xs text-gray-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 rounded-lg bg-[#0a111d] border border-[#1f2a3a] focus:border-[#d4a017] outline-none"
              required
            />
          </div>

          <div>
            <label className="text-xs text-gray-400">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-2 rounded-lg bg-[#0a111d] border border-[#1f2a3a] focus:border-[#d4a017] outline-none"
              required
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button type="submit" className="w-full btn-gold mt-2">
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}