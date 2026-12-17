import { useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import Comments from "./Comments";
import { useApp } from "../state/AppContext";
import { useToast } from "../state/Toast";
import { timeLabel } from "../utils/time";

function renderContent(text) {
  return text.split(/(#[\p{L}\p{N}_]+)/u).map((part, i) =>
    i % 2 ? <Link key={i} className="hashtag" to={`/?q=${encodeURIComponent(part)}`}>{part}</Link> : part
  );
}

function PostCard({ post, user, onLike, onDelete, onComment, onEdit, startOpen = false }) {
  const { saved, toggleSave } = useApp();
  const toast = useToast();
  const [showComments, setShowComments] = useState(startOpen);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(post.content);
  const liked = post.likedBy.includes(user);
  const mine = post.author === user;
  const isSaved = (saved?.[user] ?? []).includes(post.id);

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
    <article className="card post-card">
      <div className="post-meta">
        <div className="row">
          <Avatar name={post.author} />
          <div className="author-block">
            <Link className="author" to={`/u/${encodeURIComponent(post.author)}`}><strong>{post.author}</strong></Link>
            <span className="muted">
              <Link className="time-link" to={`/p/${post.id}`}>{timeLabel(post)}</Link>{post.edited && " · đã sửa"}
            </span>
          </div>
        </div>
        {mine && !editing && (
          <div className="row">
            <button className="btn-ghost btn-sm" onClick={() => { setDraft(post.content); setEditing(true); }}>Sửa</button>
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
        post.content && <p className="post-content">{renderContent(post.content)}</p>
      )}
      {post.image && <img className="post-image" src={post.image} alt="Ảnh bài viết" loading="lazy" />}

      <div className="stats muted">♥ {post.likedBy.length} lượt thích · 💬 {post.comments.length} bình luận</div>
      <div className="post-actions wrap">
        <button className={liked ? "btn-liked" : "btn-ghost"} onClick={() => onLike(post.id)}>{liked ? "♥ Bỏ thích" : "♡ Thích"}</button>
        <button className="btn-ghost" onClick={() => setShowComments(s => !s)}>💬 Bình luận</button>
        <button className={isSaved ? "btn-saved" : "btn-ghost"} onClick={save}>{isSaved ? "🔖 Đã lưu" : "🔖 Lưu"}</button>
        <button className="btn-ghost" onClick={share}>🔗 Chia sẻ</button>
      </div>
      {showComments && <Comments post={post} user={user} onComment={onComment} />}
    </article>
  );
}
export default PostCard;
