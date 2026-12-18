import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
    setOpen(false);
  };

  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-brand ${
      isActive ? "text-slate-900" : "text-slate-500"
    }`;

  const searchInput = (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search titles..."
      className="w-full rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm outline-none transition-all duration-300 focus:border-brand focus:bg-white sm:w-48 sm:focus:w-64"
    />
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 shadow-md backdrop-blur-md" : "bg-gradient-to-b from-white/90 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black tracking-tight text-brand">
            NETFLIX
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" end className={linkCls}>Home</NavLink>
            <NavLink to="/browse" className={linkCls}>Browse</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={submit} className="hidden sm:block">{searchInput}</form>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 transition hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fadeUp border-t border-slate-100 bg-white px-4 pb-5 md:hidden">
          <form onSubmit={submit} className="py-3">{searchInput}</form>
          <div className="flex flex-col gap-3 py-2">
            <NavLink to="/" end onClick={() => setOpen(false)} className={linkCls}>Home</NavLink>
            <NavLink to="/browse" onClick={() => setOpen(false)} className={linkCls}>Browse</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
