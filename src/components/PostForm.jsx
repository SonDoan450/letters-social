import { useState } from "react";
import Avatar from "./Avatar";

const MAX = 280;

function PostForm({ user, onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onAdd(clean);
    setText("");
  }

  return (
    <form className="card post-form" onSubmit={handleSubmit}>
      <div className="row"><Avatar name={user} /><strong>{user}</strong></div>
      <textarea value={text} onChange={e => setText(e.target.value)} maxLength={MAX} rows={3} placeholder="Bạn đang nghĩ gì?" />
      <div className="post-actions">
        <span className="muted">{text.length}/{MAX}</span>
        <button type="submit" disabled={!text.trim()}>Đăng bài</button>
      </div>
    </form>
  );
}
export default PostForm;
