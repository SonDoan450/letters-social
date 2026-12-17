import { Navigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useApp } from "../state/AppContext";

function LoginPage() {
  const { user, login, register } = useApp();
  if (user) return <Navigate to="/" replace />;
  return (
    <>
      <div className="hero">
        <h2>Kết nối. Chia sẻ. Theo dõi.</h2>
        <p>Mạng xã hội mini: đăng bài, ảnh, hashtag, bình luận và kết nối với bạn bè.</p>
        <div className="chips">
          <span>📝 Đăng bài</span><span>🖼️ Ảnh</span><span>#️⃣ Hashtag</span><span>🔔 Thông báo</span><span>🔖 Lưu bài</span>
        </div>
      </div>
      <AuthForm onLogin={login} onRegister={register} />
    </>
  );
}
export default LoginPage;
