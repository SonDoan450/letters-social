import { useState } from "react";
import { lastUsername } from "../auth/session";

function AuthForm({ onLogin, onRegister }) {
  const [mode, setMode] = useState("login");
  const [last] = useState(lastUsername);
  const [name, setName] = useState(last);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isLogin = mode === "login";

  function switchMode(next) {
    setMode(next);
    setError("");
    setConfirm("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const result = isLogin
      ? await onLogin(name, password, remember)
      : await onRegister(name, password, confirm, remember);
    setBusy(false);
    if (!result.ok) setError(result.error);
  }

  return (
    <form className="card login" onSubmit={handleSubmit}>
      <div className="auth-tabs">
        <button type="button" className={isLogin ? "" : "btn-ghost"} onClick={() => switchMode("login")}>Đăng nhập</button>
        <button type="button" className={isLogin ? "btn-ghost" : ""} onClick={() => switchMode("register")}>Đăng ký</button>
      </div>
      <h2>{isLogin ? "Chào mừng trở lại!" : "Tạo tài khoản mới"}</h2>

      <label className="field">Tên hiển thị
        <input id="username" name="username" value={name} onChange={e => setName(e.target.value)}
          placeholder="Ví dụ: Nguyễn Văn A" maxLength={30} autoComplete="username" autoFocus={!last} />
      </label>
      <label className="field">Mật khẩu
        <input id="password" name="password" type={showPw ? "text" : "password"} value={password}
          onChange={e => setPassword(e.target.value)} placeholder={isLogin ? "Nhập mật khẩu" : "Ít nhất 6 ký tự"}
          autoComplete={isLogin ? "current-password" : "new-password"} autoFocus={!!last} />
      </label>
      {!isLogin && (
        <label className="field">Nhập lại mật khẩu
          <input id="confirm" name="confirm" type={showPw ? "text" : "password"} value={confirm}
            onChange={e => setConfirm(e.target.value)} placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
        </label>
      )}
      <label className="check"><input type="checkbox" checked={showPw} onChange={e => setShowPw(e.target.checked)} /> Hiện mật khẩu</label>
      <label className="check"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Ghi nhớ đăng nhập</label>
      <p className="muted hint">
        {remember
          ? "Giữ bạn đăng nhập và nhớ sẵn tên tài khoản cho lần sau. Mật khẩu do trình duyệt của bạn lưu nếu bạn đồng ý."
          : "Phiên đăng nhập sẽ kết thúc khi bạn đóng trình duyệt. Phù hợp với máy dùng chung."}
      </p>

      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={busy || !name.trim() || !password}>
        {busy ? "Đang xử lý..." : isLogin ? "Đăng nhập" : "Đăng ký"}
      </button>
    </form>
  );
}
export default AuthForm;
