import { useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import { useApp } from "../state/AppContext";
import { formatFull } from "../utils/time";

const SHOWN_REPLIES = 2;

function CommentItem({ c, post, user, onReply }) {
  const { likeComment, editComment, deleteComment } = useApp();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(c.text);
  const likedBy = c.likedBy ?? [];
  const liked = likedBy.includes(user);
  const canDelete = c.author === user || post.author === user;

  function save(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    editComment(post.id, c.id, draft);
    setEditing(false);
  }

  return (
    <div className="comment-item">
      <Avatar name={c.author} />
      <div className="comment-main">
        <div className="comment">
          <div className="comment-head">
            <Link className="author" to={`/u/${encodeURIComponent(c.author)}`}><strong>{c.author}</strong></Link>
            <span className="muted">{formatFull(c.id)}{c.edited && " · đã sửa"}</span>
          </div>
          {editing ? (
            <form className="row" onSubmit={save}>
              <input value={draft} onChange={e => setDraft(e.target.value)} maxLength={200} autoFocus />
              <button type="submit" className="btn-sm">Lưu</button>
              <button type="button" className="btn-ghost btn-sm" onClick={() => setEditing(false)}>Hủy</button>
            </form>
          ) : (
            <div>{c.replyTo && <span className="reply-to">↪ {c.replyTo}</span>} {c.text}</div>
          )}
        </div>
        <div className="comment-actions">
          <button className={liked ? "link-btn liked" : "link-btn"} onClick={() => likeComment(post.id, c.id)}
            aria-label={liked ? "Bỏ thích bình luận" : "Thích bình luận"}>
            {liked ? "♥" : "♡"} {likedBy.length > 0 ? likedBy.length : "Thích"}
          </button>
          <button className="link-btn" onClick={() => onReply(c)}>Trả lời</button>
          {c.author === user && !editing && (
            <button className="link-btn" onClick={() => { setDraft(c.text); setEditing(true); }}>Sửa</button>
          )}
          {canDelete && (
            <button className="link-btn danger" aria-label="Xóa bình luận" onClick={() => deleteComment(post.id, c.id)}>Xóa</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Comments({ post, user, onComment }) {
  const [text, setText] = useState("");
  const [replying, setReplying] = useState(null);
  const [expanded, setExpanded] = useState({});

  const ids = new Set(post.comments.map(c => c.id));
  const roots = post.comments.filter(c => !c.parentId || !ids.has(c.parentId));
  const repliesOf = id => post.comments.filter(c => c.parentId === id);

  function submit(e) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onComment(post.id, clean, replying?.id);
    setText("");
    setReplying(null);
  }

  return (
    <div className="comments">
      {roots.map(root => {
        const replies = repliesOf(root.id);
        const shown = expanded[root.id] ? replies : replies.slice(0, SHOWN_REPLIES);
        return (
          <div key={root.id} className="thread">
            <CommentItem c={root} post={post} user={user} onReply={setReplying} />
            {replies.length > 0 && (
              <div className="replies">
                {shown.map(r => <CommentItem key={r.id} c={r} post={post} user={user} onReply={setReplying} />)}
                {replies.length > SHOWN_REPLIES && (
                  <button className="link-btn" onClick={() => setExpanded(x => ({ ...x, [root.id]: !x[root.id] }))}>
                    {expanded[root.id] ? "Ẩn bớt phản hồi" : `Xem thêm ${replies.length - SHOWN_REPLIES} phản hồi`}
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      {replying && (
        <div className="replying-bar">
          <span>Đang trả lời <strong>{replying.author}</strong></span>
          <button type="button" className="link-btn" onClick={() => setReplying(null)}>Hủy</button>
        </div>
      )}
      <form className="row" onSubmit={submit}>
        <input value={text} onChange={e => setText(e.target.value)} maxLength={200} autoFocus={!!replying}
          placeholder={replying ? `Trả lời ${replying.author}...` : "Viết bình luận..."} />
        <button type="submit" disabled={!text.trim()}>Gửi</button>
      </form>
    </div>
  );
}
export default Comments;
