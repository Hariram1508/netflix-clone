import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import Details from "./pages/Details";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/title/:id" element={<Details />} />
      </Routes>
      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        Netflix Clone · Frontend demo project
      </footer>
    </div>
  );
}
