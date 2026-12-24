import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";
import { TOPICS } from "../data/topics";
import { compressImage } from "../utils/image";

const MAX = 280;
const EMOJIS = ["😀", "😂", "😍", "🥳", "👍", "🔥", "🎉", "❤️"];

function readDraft(key) {
  try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
}

function PostForm({ user, onAdd }) {
  const draftKey = `ls:draft:${user}`;
  const [text, setText] = useState(() => readDraft(draftKey));
  const [restored] = useState(() => text.length > 0);
  const [topic, setTopic] = useState("Chia sẻ");
  const [image, setImage] = useState(null);
  const [pollOn, setPollOn] = useState(false);
  const [options, setOptions] = useState(["", ""]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const fileRef = useRef(null);

  // Tu dong luu ban nhap: dong form hay tai lai trang van con noi dung dang go.
  useEffect(() => {
    try {
      if (text) localStorage.setItem(draftKey, text);
      else localStorage.removeItem(draftKey);
    } catch { /* bo qua */ }
  }, [text, draftKey]);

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

  const setOption = (i, value) => setOptions(list => list.map((o, idx) => (idx === i ? value : o)));

  async function handleSubmit(e) {
    e.preventDefault();
    const clean = text.trim();
    let poll;
    if (pollOn) {
      poll = options.map(o => o.trim()).filter(Boolean);
      if (!clean) return setError("Hãy nhập câu hỏi cho khảo sát.");
      if (poll.length < 2) return setError("Khảo sát cần ít nhất 2 lựa chọn.");
    } else if (!clean && !image) {
      return setError("Vui lòng nhập nội dung bài viết hoặc chọn ảnh.");
    }
    setSending(true);
    setError("");
    const result = await onAdd(clean, image, topic, poll); // doi POST xong roi moi quyet dinh co xoa form hay khong
    setSending(false);
    if (!result.ok) {
      setError(result.error); // gui loi: giu nguyen noi dung de nguoi dung thu lai
      return;
    }
    // Form co the da bi dong (unmount) ngay khi dang bai xong -> xoa ban nhap truc tiep trong localStorage.
    try { localStorage.removeItem(draftKey); } catch { /* bo qua */ }
    setText("");
    setImage(null);
    setPollOn(false);
    setOptions(["", ""]);
    setShowEmoji(false);
  }

  return (
    <form className="card post-form" onSubmit={handleSubmit}>
      <div className="row"><Avatar name={user} /><strong>{user}</strong></div>
      <textarea value={text} onChange={e => { setText(e.target.value); setError(""); }} maxLength={MAX} rows={3}
        placeholder={pollOn ? "Nhập câu hỏi cho khảo sát..." : "Bạn đang nghĩ gì? Thử thêm #hashtag nhé"} />
      {restored && text && <p className="muted draft-note">📝 Đã khôi phục bản nháp của bạn.</p>}
      {pollOn && (
        <div className="poll-builder">
          {options.map((o, i) => (
            <div key={i} className="row">
              <input value={o} maxLength={60} placeholder={`Lựa chọn ${i + 1}`} aria-label={`Lựa chọn ${i + 1}`}
                onChange={e => setOption(i, e.target.value)} />
              {options.length > 2 && (
                <button type="button" className="icon-x" aria-label={`Xóa lựa chọn ${i + 1}`}
                  onClick={() => setOptions(list => list.filter((_, idx) => idx !== i))}>✕</button>
              )}
            </div>
          ))}
          {options.length < 4 && (
            <button type="button" className="link-btn" onClick={() => setOptions(list => [...list, ""])}>+ Thêm lựa chọn</button>
          )}
        </div>
      )}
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
      {sending && <p role="status" className="muted">Đang gửi bài viết...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="post-actions no-line wrap">
        <div className="row wrap">
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
          <button type="button" className="btn-ghost" onClick={() => fileRef.current.click()}>🖼️ Ảnh</button>
          <button type="button" className={pollOn ? "" : "btn-ghost"} aria-pressed={pollOn} onClick={() => setPollOn(v => !v)}>📊 Khảo sát</button>
          <button type="button" className="btn-ghost" aria-label="Chèn emoji" onClick={() => setShowEmoji(s => !s)}>😊</button>
          <select value={topic} onChange={e => setTopic(e.target.value)} aria-label="Chủ đề bài viết">
            {TOPICS.map(t => <option key={t}>{t}</option>)}
          </select>
          <span className="muted">{text.length}/{MAX}</span>
        </div>
        <button type="submit" disabled={sending}>{sending ? "Đang gửi..." : "Đăng bài"}</button>
      </div>
    </form>
  );
}
export default PostForm;
