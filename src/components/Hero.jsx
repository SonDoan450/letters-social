import { useApp } from "../state/AppContext";

const greeting = h => (h < 11 ? "Chào buổi sáng" : h < 14 ? "Chào buổi trưa" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối");

function Hero({ onCompose }) {
  const { user, posts, notifications, saved } = useApp();
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const today = posts.filter(p => typeof p.id === "number" && p.id >= startOfToday).length;
  const unread = notifications.filter(n => n.to === user && !n.read).length;
  const savedCount = (saved?.[user] ?? []).length;

  return (
    <section className="card hero-card">
      <div>
        <h2>{greeting(new Date().getHours())}, {user}! 👋</h2>
        <p>Hôm nay bạn muốn chia sẻ điều gì với mọi người?</p>
        <button type="button" onClick={onCompose}>✨ Chia sẻ điều bạn nghĩ</button>
      </div>
      <div className="hero-stats">
        <div><strong>{today}</strong><span>Bài hôm nay</span></div>
        <div><strong>{unread}</strong><span>Thông báo mới</span></div>
        <div><strong>{savedCount}</strong><span>Bài đã lưu</span></div>
      </div>
    </section>
  );
}
export default Hero;
