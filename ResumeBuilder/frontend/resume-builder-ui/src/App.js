import { useState } from "react";
import HomePage from "./pages/HomePage";
import BuilderPage from "./pages/BuilderPage";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [editData, setEditData] = useState(null);

  if (page === "builder")
    return <BuilderPage goHome={() => setPage("home")} initial={editData} />;

  return (
    <HomePage
      onNew={() => { setEditData(null); setPage("builder"); }}
      onEdit={(data) => { setEditData(data); setPage("builder"); }}
    />
  );
}