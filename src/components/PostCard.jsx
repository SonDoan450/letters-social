import { useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import { formatFull, timeLabel } from "../utils/time";

function PostCard({ post, user, onLike, onDelete, onComment }) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const liked = post.likedBy.includes(user);

  function submitComment(e) {
    e.preventDefault();
    const clean = comment.trim();
    if (!clean) return;
    onComment(post.id, clean);
    setComment("");
  }

  return (
    <article className="card post-card">
      <div className="post-meta">
        <div className="row">
          <Avatar name={post.author} />
          <div className="author-block">
            <Link className="author" to={`/u/${encodeURIComponent(post.author)}`}><strong>{post.author}</strong></Link>
            <span className="muted">{timeLabel(post)}</span>
          </div>
        </div>
        {post.author === user && <button className="btn-danger btn-sm" onClick={() => onDelete(post.id)}>Xóa</button>}
      </div>
      <p className="post-content">{post.content}</p>
      <div className="stats muted">♥ {post.likedBy.length} lượt thích · 💬 {post.comments.length} bình luận</div>
      <div className="post-actions">
        <button className={liked ? "btn-liked" : "btn-ghost"} onClick={() => onLike(post.id)}>{liked ? "♥ Bỏ thích" : "♡ Thích"}</button>
        <button className="btn-ghost" onClick={() => setShowComments(s => !s)}>💬 Bình luận</button>
      </div>
      {showComments && (
        <div className="comments">
          {post.comments.map(c => (
            <div key={c.id} className="comment">
              <div className="comment-head"><strong>{c.author}</strong><span className="muted">{formatFull(c.id)}</span></div>
              <div>{c.text}</div>
            </div>
          ))}
          <form className="row" onSubmit={submitComment}>
            <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Viết bình luận..." maxLength={200} />
            <button type="submit" disabled={!comment.trim()}>Gửi</button>
          </form>
        </div>
      )}
    </article>
  );
}
export default PostCard;
