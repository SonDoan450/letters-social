import { Link } from "react-router-dom";

const FAQ = [
  ["Làm sao đăng bài mới?", <>Vào <Link to="/create">Đăng bài</Link>, nhập nội dung (có thể thêm ảnh, khảo sát, chủ đề, emoji) rồi bấm Đăng bài. Đăng thành công bạn được đưa về Trang chủ.</>],
  ["Làm sao gắn vị trí vào bài viết?", <>Vào <Link to="/map">Bản đồ</Link>, bấm lên bản đồ hoặc tìm địa điểm, rồi chọn "Đăng bài với vị trí này". Vị trí chỉ gắn cho bài kế tiếp và có thể bỏ ngay trên trang Đăng bài.</>],
  ["Bản đồ báo \"Chưa cấu hình VITE_MAPBOX_TOKEN\"?", "Tạo file .env.local cùng cấp package.json với nội dung VITE_MAPBOX_TOKEN=pk.... (public token của Mapbox), rồi khởi động lại npm run dev. Trên Vercel, thêm biến này ở Settings → Environment Variables và Redeploy."],
  ["Dữ liệu của tôi lưu ở đâu?", "Trong localStorage của trình duyệt trên máy bạn. Đổi trình duyệt, đổi máy hoặc xóa dữ liệu duyệt web thì dữ liệu không còn. Khi có backend, dữ liệu sẽ dùng chung được."],
  ["Đổi giao diện sáng/tối và màu chủ đề?", "Dùng nút 🌙/☀️ và 🎨 ở góc phải thanh trên cùng. Lựa chọn được nhớ cho lần sau."],
  ["Mất bài khi tải lại trang?", "Không. Bài đăng, Like và bình luận được lưu trong trình duyệt. Riêng bài lấy từ API chỉ là dữ liệu mô phỏng và được tải lại mỗi lần mở trang."]
];

export default function HelpPage() {
  return (
    <section className="narrow">
      <h2>Trợ giúp</h2>
      <div className="card faq">
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
