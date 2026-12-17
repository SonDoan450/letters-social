import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import { useApp } from "../state/AppContext";
import { followersOf, followingOf } from "../state/selectors";
import { topTags } from "../utils/text";

function Sidebar() {
  const { user, posts, accounts, follows, toggleFollow } = useApp();
  const following = followingOf(follows, user);
  const counts = {};
  accounts.forEach(a => { counts[a.name] = counts[a.name] ?? 0; });
  posts.forEach(p => { counts[p.author] = (counts[p.author] ?? 0) + 1; });
  const suggestions = Object.keys(counts)
    .filter(n => n !== user && !following.includes(n))
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, 4);
  const tags = topTags(posts, 5);

  return (
    <aside className="sidebar">
      <section className="card me">
        <Avatar name={user} />
        <Link className="author" to={`/u/${encodeURIComponent(user)}`}><strong>{user}</strong></Link>
        <div className="me-stats">
          <div><strong>{counts[user] ?? 0}</strong><span>Bài viết</span></div>
          <div><strong>{followersOf(follows, user).length}</strong><span>Người theo dõi</span></div>
          <div><strong>{following.length}</strong><span>Đang theo dõi</span></div>
        </div>
      </section>

      <section className="card">
        <h3>🔥 Hashtag nổi bật</h3>
        {tags.length === 0 && <p className="muted">Chưa có hashtag nào.</p>}
        {tags.map(([tag, n]) => (
          <Link key={tag} className="tag-row" to={`/?q=${encodeURIComponent(tag)}`}>
            <span>{tag}</span><span className="muted">{n} bài</span>
          </Link>
        ))}
      </section>

      <section className="card">
        <h3>👥 Gợi ý theo dõi</h3>
        {suggestions.length === 0 && <p className="muted">Bạn đã theo dõi tất cả mọi người.</p>}
        {suggestions.map(name => (
          <div key={name} className="suggest">
            <Link className="author row" to={`/u/${encodeURIComponent(name)}`}><Avatar name={name} /><strong>{name}</strong></Link>
            <button className="btn-sm" onClick={() => toggleFollow(name)}>Theo dõi</button>
          </div>
        ))}
      </section>
    </aside>
  );
}
export default Sidebar;
