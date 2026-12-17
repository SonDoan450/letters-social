import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import PostForm from "../components/PostForm";
import NewsFeed from "../components/NewsFeed";
import Sidebar from "../components/Sidebar";
import { useApp } from "../state/AppContext";
import { followingOf } from "../state/selectors";
import { filterPosts } from "../utils/feed";

const score = p => p.likedBy.length + p.comments.length;

function FeedPage() {
  const { user, posts, follows, addPost, editPost, toggleLike, addComment, deletePost } = useApp();
  const [params, setParams] = useSearchParams();
  const [showFeed, setShowFeed] = useState(true);
  const [tab, setTab] = useState("all");
  const [sort, setSort] = useState("new");
  const query = params.get("q") ?? "";
  const setQuery = v => setParams(v ? { q: v } : {}, { replace: true });
  const following = followingOf(follows, user);

  let visible = filterPosts({ posts, tab, user, following, query });
  if (sort === "hot") visible = [...visible].sort((a, b) => score(b) - score(a));

  return (
    <div className="layout">
      <div>
        <PostForm user={user} onAdd={addPost} />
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
          </div>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm bài viết, tác giả hoặc #hashtag..." />
        </div>
        {showFeed && (
          <NewsFeed posts={visible} user={user}
            empty={tab === "following" && following.length === 0 ? "Bạn chưa theo dõi ai. Hãy theo dõi vài người ở mục Gợi ý để xem bài của họ tại đây." : undefined} onLike={toggleLike} onDelete={deletePost} onComment={addComment} onEdit={editPost} />
        )}
      </div>
      <Sidebar />
    </div>
  );
}
export default FeedPage;
