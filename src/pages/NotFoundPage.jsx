import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="card notfound">
      <div className="nf-code" aria-hidden="true">404</div>
      <p>Không tìm thấy trang.</p>
      <Link to="/">← Về trang chủ</Link>
    </section>
  );
}
