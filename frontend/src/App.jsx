import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Packs from "./pages/Packs";
import Collection from "./pages/Collection";
import Spin from "./pages/Spin";
import Leaderboard from "./pages/Leaderboard";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("ufcu_token");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/packs" />} />
        <Route path="packs" element={<Packs />} />
        <Route path="collection" element={<Collection />} />
        <Route path="spin" element={<Spin />} />
        <Route path="leaderboard" element={<Leaderboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}