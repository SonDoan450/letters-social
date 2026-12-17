import { useRef, useState } from "react";
import Avatar from "./Avatar";
import { compressImage } from "../utils/image";

const MAX = 280;
const EMOJIS = ["😀", "😂", "😍", "🥳", "👍", "🔥", "🎉", "❤️"];

function PostForm({ user, onAdd }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const fileRef = useRef(null);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Vui lòng chọn file ảnh.");
    try {
      setError("");
      setImage(await compressImage(file));
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean && !image) return;
    onAdd(clean, image);
    setText("");
    setImage(null);
    setShowEmoji(false);
  }

  return (
    <form className="card post-form" onSubmit={handleSubmit}>
      <div className="row"><Avatar name={user} /><strong>{user}</strong></div>
      <textarea value={text} onChange={e => setText(e.target.value)} maxLength={MAX} rows={3} placeholder="Bạn đang nghĩ gì? Thử thêm #hashtag nhé" />
      {showEmoji && (
        <div className="emoji-bar">
          {EMOJIS.map(emoji => (
            <button key={emoji} type="button" className="emoji" onClick={() => setText(t => (t + emoji).slice(0, MAX))}>{emoji}</button>
          ))}
        </div>
      )}
      {image && (
        <div className="preview">
          <img src={image} alt="Xem trước" />
          <button type="button" className="btn-danger btn-sm" onClick={() => setImage(null)}>Bỏ ảnh</button>
        </div>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="post-actions no-line">
        <div className="row">
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
          <button type="button" className="btn-ghost" onClick={() => fileRef.current.click()}>🖼️ Ảnh</button>
          <button type="button" className="btn-ghost" aria-label="Chèn emoji" onClick={() => setShowEmoji(s => !s)}>😊</button>
          <span className="muted">{text.length}/{MAX}</span>
        </div>
        <button type="submit" disabled={!text.trim() && !image}>Đăng bài</button>
      </div>
    </form>
  );
}
export default PostForm;
