import { useState } from "react";

function LoginForm({ onLogin }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const clean = name.trim();
    if (clean) onLogin(clean);
  }

  return (
    <form className="card login" onSubmit={handleSubmit}>
      <h2>Chào mừng bạn!</h2>
      <p>Nhập tên hiển thị để tham gia bảng tin.</p>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Ví dụ: Nguyễn Văn A" maxLength={30} autoFocus />
      <button type="submit" disabled={!name.trim()}>Vào bảng tin</button>
    </form>
  );
}
export default LoginForm;
