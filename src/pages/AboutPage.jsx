import { Link } from "react-router-dom";

const LEARNED = ["Component", "Props", "State", "Form", "Conditional Rendering", "useEffect", "REST API", "Mapbox", "React Router"];

export default function AboutPage() {
  return (
    <section className="narrow">
      <h2>Giới thiệu</h2>
      <div className="card">
        <p>Letters Social Mini là dự án thực hành môn Ứng dụng Web bằng React: một mạng xã hội thu nhỏ để đăng bài, thích, bình luận, theo dõi và gắn vị trí lên bản đồ.</p>
        <h3>Đã học</h3>
        <div className="chips left">
          {LEARNED.map(item => <span key={item} className="chip-link">{item}</span>)}
        </div>
        <h3>Ứng dụng này là SPA</h3>
        <p>Các trang chuyển đổi bằng React Router nên trình duyệt không tải lại toàn bộ trang, và dữ liệu đang dùng (Like, bài mới, vị trí đã chọn) được giữ khi bạn đổi trang.</p>
        <p className="muted">Xem thêm <Link to="/profile">hồ sơ nhà phát triển</Link> hoặc trang <Link to="/help">Trợ giúp</Link>.</p>
      </div>
    </section>
  );
}
