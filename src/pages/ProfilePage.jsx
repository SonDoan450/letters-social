import Avatar from "../components/Avatar";
import { developer as d } from "../data/developer";
import { useApp } from "../state/AppContext";
import { coverOf } from "../utils/color";

const JOURNEY = [
  ["Buổi 5", "Component, Props, State, useEffect"],
  ["Buổi 6", "Form và Controlled Component"],
  ["Buổi 7", "Conditional Rendering"],
  ["Buổi 8", "REST API (GET / POST)"],
  ["Buổi 9", "Mapbox GL JS và Geocoder"],
  ["Buổi 10", "React Router và SPA"]
];

export default function ProfilePage() {
  const { posts } = useApp();
  const displayName = d.fullName || d.name;
  // Moi muc de trong (chuoi rong) se tu an: conditional rendering.
  const links = [
    ["🐙 GitHub", d.github], ["📦 Mã nguồn dự án", d.repo],
    ["🌐 Demo trực tuyến", d.demo], ["✉️ Email", d.email && `mailto:${d.email}`]
  ].filter(([, href]) => href);

  return (
    <section className="narrow">
      <h2>Hồ sơ nhà phát triển</h2>
      <div className="card profile-card dev-card">
        <div className="cover" style={{ background: coverOf(d.name) }} />
        <div className="profile-body">
          <div className="profile-top"><Avatar name={d.name} /></div>
          <h2>{displayName}</h2>
          <p className="muted">{d.title}{d.school && ` · ${d.school}`}</p>
          {d.bio && <p className="bio">{d.bio}</p>}
          {links.length > 0 && (
            <div className="row wrap">
              {links.map(([label, href]) => (
                <a key={label} className="loc-btn" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Công nghệ sử dụng</h3>
        <div className="chips left">
          {d.skills.map(s => <span key={s} className="chip-link">{s}</span>)}
        </div>
        <p className="muted">Ứng dụng đang có {posts.length} bài viết (dữ liệu thật từ ứng dụng này).</p>
      </div>

      <div className="card">
        <h3>Hành trình học tập</h3>
        <ol className="journey">
          {JOURNEY.map(([when, what]) => <li key={when}><strong>{when}</strong><span>{what}</span></li>)}
        </ol>
      </div>
    </section>
  );
}
