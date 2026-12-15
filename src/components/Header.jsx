import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
  const { user, logout } = useApp();
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("ls:theme", theme); } catch { /* bo qua */ }
  }, [theme]);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand">
          <h1>✉️ Letters Social</h1>
          <p>Mạng xã hội mini của lớp Ứng dụng Web</p>
        </Link>
        <div className="header-user">
          {user && (
            <>
              <Link className="brand row" to={`/u/${encodeURIComponent(user)}`}><Avatar name={user} /><span>{user}</span></Link>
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
