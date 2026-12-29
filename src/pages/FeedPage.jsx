import { lazy, Suspense, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Hero from "../components/Hero";
import PostForm from "../components/PostForm";
import Skeleton from "../components/Skeleton";
import NewsFeed from "../components/NewsFeed";
import Sidebar from "../components/Sidebar";
import { TOPICS } from "../data/topics";
import { isApiPost } from "../services/postService";
import { useApp } from "../state/AppContext";
import { followingOf } from "../state/selectors";
import { filterPosts } from "../utils/feed";

// Tai MapView (va thu vien Mapbox ~1.7MB) khi nguoi dung bam "Hien ban do", khong tai luc mo trang.
const MapView = lazy(() => import("../components/MapView"));

const score = p => p.likedBy.length + p.comments.length;

function FeedPage() {
  const { user, posts, follows, api, reloadApi, addPost, editPost, toggleLike, addComment, deletePost } = useApp();
  const [params, setParams] = useSearchParams();
  const [showForm, setShowForm] = useState(false);
  const [showFeed, setShowFeed] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);   // diem dang chon tren ban do
  const [attachedLocation, setAttachedLocation] = useState(null);   // diem se gan vao bai dang
  const [tab, setTab] = useState("all");
  const [sort, setSort] = useState("new");
  const [likedOnly, setLikedOnly] = useState(false);
  const query = params.get("q") ?? "";
  const selectedTopic = params.get("topic") ?? "Tất cả";
  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };
  const setQuery = v => updateParam("q", v);
  const setSelectedTopic = t => updateParam("topic", t === "Tất cả" ? "" : t);
  const following = followingOf(follows, user);

  let visible = filterPosts({ posts, tab, user, following, query, topic: selectedTopic, likedOnly });
  if (sort === "hot") visible = [...visible].sort((a, b) => score(b) - score(a));

  // Co it nhat mot bo loc dang bat thi moi hien nut "Xoa bo loc".
  const filtering = selectedTopic !== "Tất cả" || likedOnly || tab !== "all" || query.trim() !== "";
  function clearFilters() {
    setParams({}, { replace: true }); // xoa ca ?q= va ?topic= trong mot lan
    setLikedOnly(false);
    setTab("all");
  }

  const apiCount = posts.filter(isApiPost).length;
  const localCount = posts.length - apiCount;

  // Dang bai thanh cong: dong form, hien bang tin va bo loc de bai moi luon nhin thay.
  async function handleAddPost(content, image, topic, poll) {
    const result = await addPost(content, image, topic, poll, attachedLocation ?? undefined);
    if (result.ok) {
      setAttachedLocation(null);
      clearFilters();
      setShowForm(false);
      setShowFeed(true);
    }
    return result;
  }

  const emptyMessage =
    tab === "following" && following.length === 0
      ? "Bạn chưa theo dõi ai. Hãy theo dõi vài người ở mục Gợi ý để xem bài của họ tại đây."
      : filtering
        ? "Chưa có bài viết nào phù hợp với bộ lọc. Hãy thử chọn bộ lọc khác."
        : undefined; // undefined -> dung thong bao mac dinh cua NewsFeed

  return (
    <div className="layout">
      <div>
        <Hero onCompose={() => setShowForm(true)} />
        <button type="button" onClick={() => setShowForm(v => !v)}>
          {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
        </button>
        {showForm && <PostForm user={user} onAdd={handleAddPost} />}
        {attachedLocation && (
          <div className="loc-chip" role="status">
            <span>📍 Bài đăng sẽ kèm vị trí: {attachedLocation.lat.toFixed(5)}, {attachedLocation.lng.toFixed(5)}</span>
            <button type="button" className="link-btn" onClick={() => setAttachedLocation(null)}>Bỏ vị trí</button>
          </div>
        )}

        <div className="toolbar">
          <div className="row wrap">
            {[["all", "Tất cả"], ["following", "Đang theo dõi"], ["mine", "Bài của tôi"]].map(([key, label]) => (
              <button key={key} className={tab === key ? "" : "btn-ghost"} onClick={() => setTab(key)}>{label}</button>
            ))}
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sắp xếp">
              <option value="new">Mới nhất</option>
              <option value="hot">Nổi bật</option>
            </select>
            <button className="btn-ghost" onClick={() => setShowFeed(s => !s)}>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}</button>
            <button type="button" className="btn-ghost" onClick={() => setShowMap(v => !v)}>{showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}</button>
          </div>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm bài viết, tác giả hoặc #hashtag..." />

          <div className="row wrap filters">
            <label htmlFor="topic-filter">Chủ đề:</label>
            <select id="topic-filter" value={selectedTopic} onChange={e => setSelectedTopic(e.target.value)}>
              <option>Tất cả</option>
              {TOPICS.map(t => <option key={t}>{t}</option>)}
            </select>
            <label className="check">
              <input type="checkbox" checked={likedOnly} onChange={e => setLikedOnly(e.target.checked)} />
              Chỉ xem bài đã thích
            </label>
          </div>
          <div className="row wrap filters">
            <span className="muted">{`Đang hiển thị ${visible.length}/${posts.length} bài viết`}</span>
            {filtering && <button type="button" className="btn-ghost btn-sm" onClick={clearFilters}>Xóa bộ lọc</button>}
          </div>
        </div>

        {showMap && (
          <section className="map-panel">
            <h2>Bản đồ cộng đồng Letters Social Mini</h2>
            <Suspense fallback={<p className="muted" role="status">Đang tải bản đồ...</p>}>
              <MapView onLocationChange={setSelectedLocation} />
            </Suspense>
            {selectedLocation ? (
              <>
                <p>Đã chọn: {selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}</p>
                <button type="button" onClick={() => { setAttachedLocation(selectedLocation); setShowForm(true); }}>
                  Sử dụng vị trí này cho bài đăng
                </button>
              </>
            ) : (
              <p>Nhấn vào bản đồ để chọn vị trí.</p>
            )}
          </section>
        )}

        <div className="api-bar">
          {api.loading && <p role="status" className="api-status">Đang tải bài viết từ API...</p>}
          {api.error && <p role="alert" className="error">{api.error}. Đang dùng dữ liệu mẫu.</p>}
          <div className="row wrap">
            <span className="muted">
              {apiCount > 0 ? `Bài từ API: ${apiCount} · Bài cục bộ: ${localCount}` : `Chưa có bài từ API · Bài cục bộ: ${localCount}`}
            </span>
            <button type="button" className="btn-ghost btn-sm" onClick={reloadApi} disabled={api.loading}>
              {api.loading ? "Đang tải..." : "Tải lại từ API"}
            </button>
          </div>
        </div>

        {showFeed && (
          <NewsFeed key={[tab, sort, selectedTopic, likedOnly, query].join("|")} pageSize={6} posts={visible} user={user} empty={emptyMessage}
            onLike={toggleLike} onDelete={deletePost} onComment={addComment} onEdit={editPost} />
        )}
        {api.loading && <Skeleton />}
      </div>
      <Sidebar />
    </div>
  );
}
export default FeedPage;
