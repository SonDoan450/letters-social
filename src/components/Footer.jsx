import { useState } from "react";
import { useApp } from "../state/AppContext";
import { cleanText, saveFeedback, validateFeedback } from "../utils/feedback";

function Footer() {
  const { user } = useApp();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(null); // null = dung ten tai khoan dang dang nhap
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [thanks, setThanks] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = { name: cleanText(name ?? user ?? ""), message: cleanText(message) };
    const found = validateFeedback(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    saveFeedback(data);
    setMessage("");
    setOpen(false);
    setThanks(true);
  }

  return (
    <footer className="footer">
      <div>© 2026 · Letters Social · Làm bằng React ♥</div>
      <button type="button" className="btn-ghost btn-sm" onClick={() => { setOpen(v => !v); setThanks(false); }}>
        {open ? "Đóng góp ý" : "💬 Góp ý"}
      </button>
      {thanks && <p role="status" className="thanks">Cảm ơn bạn đã góp ý!</p>}
      {open && (
        <form className="card feedback-form" onSubmit={handleSubmit} noValidate>
          <input aria-label="Họ tên người góp ý" placeholder="Họ tên" maxLength={30}
            value={name ?? user ?? ""} onChange={e => setName(e.target.value)} />
          {errors.name && <p className="error" role="alert">{errors.name}</p>}
          <textarea aria-label="Nội dung góp ý" placeholder="Nội dung góp ý (10–300 ký tự)" rows={3} maxLength={300}
            value={message} onChange={e => setMessage(e.target.value)} />
          {errors.message && <p className="error" role="alert">{errors.message}</p>}
          <button type="submit">Gửi góp ý</button>
        </form>
      )}
    </footer>
  );
}
export default Footer;
