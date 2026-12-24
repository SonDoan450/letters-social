import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "./Avatar";
import { useApp } from "../state/AppContext";

const ACCENTS = [
  ["indigo", "#4f46e5", "Chàm"], ["rose", "#e11d48", "Hồng"], ["emerald", "#059669", "Lục"],
  ["amber", "#d97706", "Cam"], ["sky", "#0284c7", "Xanh da trời"]
];

function initialAccent() {
  try { return localStorage.getItem("ls:accent") || "indigo"; } catch { return "indigo"; }
}

function initialTheme() {
  try {
    const saved = localStorage.getItem("ls:theme");
    if (saved) return saved;
  } catch { /* bo qua */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light";
}

function Header() {
  const { user, logout, notifications } = useApp();
  const [theme, setTheme] = useState(initialTheme);
  const [q, setQ] = useState("");
  const [accent, setAccent] = useState(initialAccent);
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try { localStorage.setItem("ls:accent", accent); } catch { /* bo qua */ }
  }, [accent]);
  const navigate = useNavigate();

  function search(e) {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    setQ("");
  }
  const unread = user ? notifications.filter(n => n.to === user && !n.read).length : 0;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("ls:theme", theme); } catch { /* bo qua */ }
  }, [theme]);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand"><h1>✉️ Letters Social</h1></Link>
        {user && (
          <form className="header-search" role="search" onSubmit={search}>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm người, bài viết, #hashtag..." aria-label="Tìm kiếm" />
          </form>
        )}
        <div className="header-user">
          {user && (
            <>
              <Link to="/search" className="bell show-sm" aria-label="Mở trang tìm kiếm" title="Tìm kiếm">🔍</Link>
              <Link to="/saved" className="bell" aria-label="Bài đã lưu" title="Bài đã lưu">🔖</Link>
              <Link to="/notifications" className="bell" aria-label="Thông báo" title="Thông báo">
                🔔{unread > 0 && <span className="badge">{unread}</span>}
              </Link>
              <Link className="brand row" to={`/u/${encodeURIComponent(user)}`}><Avatar name={user} /><span className="hide-sm">{user}</span></Link>
              <button className="btn-ghost btn-sm" onClick={logout}>Đăng xuất</button>
            </>
          )}
          <div className="palette">
            <button className="btn-ghost btn-sm" aria-label="Chọn màu chủ đề" title="Chọn màu chủ đề" onClick={() => setShowPalette(v => !v)}>🎨</button>
            {showPalette && (
              <div className="palette-pop" role="group" aria-label="Màu chủ đề">
                {ACCENTS.map(([key, color, label]) => (
                  <button key={key} type="button" aria-label={label} title={label} aria-pressed={accent === key}
                    className={`swatch ${accent === key ? "on" : ""}`} style={{ background: color }}
                    onClick={() => { setAccent(key); setShowPalette(false); }} />
                ))}
              </div>
            )}
          </div>
          <button className="btn-ghost btn-sm" onClick={() => setTheme(t => (t === "dark" ? "light" : "dark"))}
            aria-label="Đổi giao diện sáng/tối" title="Đổi giao diện sáng/tối">{theme === "dark" ? "☀️" : "🌙"}</button>
        </div>
      </div>
    </header>
  );
}
export default Header;
