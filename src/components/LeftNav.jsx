import { Link, useLocation, useSearchParams } from "react-router-dom";
import { TOPICS } from "../data/topics";
import { useApp } from "../state/AppContext";

const TOPIC_COLORS = { "Học tập": "#10b981", "Công nghệ": "#3b82f6", "Chia sẻ": "#ec4899" };

function LeftNav() {
  const { user, notifications } = useApp();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const topic = params.get("topic");
  const unread = notifications.filter(n => n.to === user && !n.read).length;
  const me = `/u/${encodeURIComponent(user)}`;
  const path = decodeURIComponent(pathname);

  const items = [
    ["/", "🏠", "Bảng tin", path === "/" && !topic, 0],
    ["/search", "🔍", "Tìm kiếm", path === "/search", 0],
    ["/notifications", "🔔", "Thông báo", path === "/notifications", unread],
    ["/saved", "🔖", "Bài đã lưu", path === "/saved", 0],
    [me, "👤", "Hồ sơ của tôi", path === decodeURIComponent(me), 0]
  ];

  return (
    <nav className="leftnav" aria-label="Điều hướng chính">
      <div className="card">
        {items.map(([to, icon, label, on, badge]) => (
          <Link key={to} to={to} className={`nav-link ${on ? "on" : ""}`} aria-current={on ? "page" : undefined}>
            <span aria-hidden="true">{icon}</span>
            <span className="grow">{label}</span>
            {badge > 0 && <span className="nav-badge">{badge}</span>}
          </Link>
        ))}
      </div>
      <div className="card">
        <h3>Chủ đề</h3>
        {TOPICS.map(t => {
          const on = path === "/" && topic === t;
          return (
            <Link key={t} to={`/?topic=${encodeURIComponent(t)}`} className={`nav-link ${on ? "on" : ""}`} aria-current={on ? "page" : undefined}>
              <span className="dot" style={{ background: TOPIC_COLORS[t] }} aria-hidden="true" />
              <span className="grow">{t}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
export default LeftNav;
