import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "./Avatar";
import { useApp } from "../state/AppContext";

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
        <Link to="/" className="brand brand-lockup" aria-label="Letters Social - Trang chủ">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="img">
              <defs>
                <linearGradient id="lettersMark" x1="5" y1="4" x2="43" y2="44" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8175F4" />
                  <stop offset="1" stopColor="#C16BD8" />
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="42" height="42" rx="14" fill="url(#lettersMark)" />
              <path d="M13 16.5C13 14.57 14.57 13 16.5 13H31.5C33.43 13 35 14.57 35 16.5V30.5C35 32.43 33.43 34 31.5 34H16.5C14.57 34 13 32.43 13 30.5V16.5Z" fill="white" fillOpacity=".16" stroke="white" strokeWidth="1.7" />
              <path d="M14.5 17L24 24.5L33.5 17" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18 30L22 26.8" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M30 30L26 26.8" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-copy"><strong>Letters</strong><span>Social</span></span>
        </Link>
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
          <button className="btn-ghost btn-sm" onClick={() => setTheme(t => (t === "dark" ? "light" : "dark"))}
            aria-label="Đổi giao diện sáng/tối" title="Đổi giao diện sáng/tối">{theme === "dark" ? "☀️" : "🌙"}</button>
        </div>
      </div>
    </header>
  );
}
export default Header;
