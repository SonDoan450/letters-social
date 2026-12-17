import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "../components/Avatar";
import { useApp } from "../state/AppContext";
import { timeLabel } from "../utils/time";

const TEXT = {
  like: "đã thích bài viết của bạn",
  comment: "đã bình luận về bài viết của bạn",
  reply: "đã trả lời bình luận của bạn",
  commentLike: "đã thích bình luận của bạn",
  follow: "đã bắt đầu theo dõi bạn"
};

function NotificationsPage() {
  const { user, notifications, markRead } = useApp();
  const mine = notifications.filter(n => n.to === user);
  // Ghi nho thong bao moi luc vao trang de van to sang sau khi danh dau da doc.
  const [fresh] = useState(() => new Set(mine.filter(n => !n.read).map(n => n.id)));
  const unread = mine.filter(n => !n.read).length;

  useEffect(() => { if (unread) markRead(); }, [unread, markRead]);

  return (
    <div className="narrow">
      <h2>🔔 Thông báo</h2>
      {mine.length === 0 && <p className="card muted">Chưa có thông báo nào. Hãy đăng bài và kết nối với mọi người!</p>}
      {mine.map(n => (
        <div key={n.id} className={`card notif ${fresh.has(n.id) ? "notif-new" : ""}`}>
          <Avatar name={n.from} />
          <div className="grow">
            <Link className="author" to={`/u/${encodeURIComponent(n.from)}`}><strong>{n.from}</strong></Link> {TEXT[n.type]}
            <div className="muted">
              {timeLabel({ id: n.id, time: "" })}
              {n.postId && <> · <Link to={`/p/${n.postId}`}>Xem bài viết</Link></>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default NotificationsPage;
