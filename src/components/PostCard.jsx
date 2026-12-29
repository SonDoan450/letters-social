import { useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import Comments from "./Comments";
import LikersModal from "./LikersModal";
import Poll from "./Poll";
import { DEFAULT_TOPIC } from "../data/topics";
import { useApp } from "../state/AppContext";
import { useToast } from "../state/Toast";
import { tokenize } from "../utils/text";
import { timeLabel } from "../utils/time";

const LIMIT = 120; // bai dai hon 120 ky tu thi co nut Xem them

function renderContent(text, urls = true) {
  return tokenize(text, { urls }).map((t, i) => {
    if (t.type === "tag") return <Link key={i} className="hashtag" to={`/?q=${encodeURIComponent(t.value)}`}>{t.value}</Link>;
    if (t.type === "url") return <a key={i} className="hashtag" href={t.value} target="_blank" rel="noopener noreferrer nofollow">{t.value}</a>;
    return t.value;
  });
}

function PostCard({ post, user, onLike, onDelete, onComment, onEdit, startOpen = false }) {
  const { saved, toggleSave, profiles, togglePin } = useApp();
  const toast = useToast();
  const [showComments, setShowComments] = useState(startOpen);
  const [showLikers, setShowLikers] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(post.content);
  const liked = post.likedBy.includes(user);
  const isLongPost = post.content.length > LIMIT;
  const mine = post.author === user;
  const isSaved = (saved?.[user] ?? []).includes(post.id);
  const pinned = profiles?.[post.author]?.pinned === post.id;
  const topic = post.topic ?? DEFAULT_TOPIC;

  function saveEdit() {
    if (!draft.trim()) return;
    onEdit(post.id, draft);
    setEditing(false);
    toast("Đã cập nhật bài viết");
  }

  function save() {
    toggleSave(post.id);
    toast(isSaved ? "Đã bỏ lưu bài viết" : "Đã lưu bài viết");
  }

  function pin() {
    togglePin(post.id);
    toast(pinned ? "Đã bỏ ghim bài viết" : "Đã ghim bài viết lên hồ sơ");
  }

  async function share() {
    const url = `${window.location.origin}/p/${post.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast("Đã sao chép liên kết bài viết");
    } catch {
      toast(url);
    }
  }

  return (
    <article className="card post-card" data-topic={topic}>
      {pinned && <div className="pin-badge">📌 Đã ghim</div>}
      <div className="post-meta">
        <div className="row">
          <Avatar name={post.author} />
          <div className="author-block">
            <Link className="author" to={`/u/${encodeURIComponent(post.author)}`}><strong>{post.author}</strong></Link>
            <span className="muted">
              <Link className="time-link" to={`/p/${post.id}`}>{timeLabel(post)}</Link>{post.edited && " · đã sửa"} <span className="topic-chip" data-topic={topic}>{topic}</span>
            </span>
          </div>
        </div>
        {mine && !editing && (
          <div className="row wrap">
            <button className="btn-ghost btn-sm" onClick={() => { setDraft(post.content); setEditing(true); }}>Sửa</button>
            <button className="btn-ghost btn-sm" onClick={pin}>{pinned ? "Bỏ ghim" : "📌 Ghim"}</button>
            <button className="btn-danger btn-sm" onClick={() => onDelete(post.id)}>Xóa</button>
          </div>
        )}
      </div>

      {editing ? (
        <div>
          <textarea value={draft} onChange={e => setDraft(e.target.value)} maxLength={280} rows={3} />
          <div className="row">
            <button className="btn-sm" onClick={saveEdit} disabled={!draft.trim()}>Lưu</button>
            <button className="btn-ghost btn-sm" onClick={() => setEditing(false)}>Hủy</button>
          </div>
        </div>
      ) : (
        post.content && (
          <>
            <p className="post-content">
              {expanded || !isLongPost
                ? renderContent(post.content)
                : renderContent(post.content.slice(0, LIMIT) + "...", false)}
            </p>
            {isLongPost && (
              <button type="button" className="link-btn more-btn" onClick={() => setExpanded(v => !v)}>
                {expanded ? "Thu gọn" : "Xem thêm"}
              </button>
            )}
          </>
        )
      )}
      {post.image && <img className="post-image" src={post.image} alt="Ảnh bài viết" loading="lazy" />}
      {post.poll && <Poll post={post} user={user} />}
      {post.location && (
        <p className="post-location">
          📍 Có vị trí đính kèm ·{" "}
          <a href={`https://www.google.com/maps?q=${post.location.lat},${post.location.lng}`} target="_blank" rel="noopener noreferrer">Xem trên bản đồ</a>
        </p>
      )}

      <div className="stats muted">
        {post.likedBy.length > 0
          ? <button type="button" className="link-btn" onClick={() => setShowLikers(true)}>♥ {post.likedBy.length} lượt thích</button>
          : "♥ 0 lượt thích"}
        {" · "}💬 {post.comments.length} bình luận
      </div>
      <div className="post-actions wrap">
        <button className={liked ? "btn-liked" : "btn-ghost"} onClick={() => onLike(post.id)}>{liked ? "❤️ Đã thích" : "♡ Thích"} ({post.likedBy.length})</button>
        <button className="btn-ghost" onClick={() => setShowComments(s => !s)}>💬 Bình luận</button>
        <button className={isSaved ? "btn-saved" : "btn-ghost"} onClick={save}>{isSaved ? "🔖 Đã lưu" : "🔖 Lưu"}</button>
        <button className="btn-ghost" onClick={share}>🔗 Chia sẻ</button>
      </div>
      {showComments && <Comments post={post} user={user} onComment={onComment} />}
      {showLikers && <LikersModal names={post.likedBy} onClose={() => setShowLikers(false)} />}
    </article>
  );
}
export default PostCard;
