import { useState } from "react";
import PostForm from "../components/PostForm";
import NewsFeed from "../components/NewsFeed";
import { useApp } from "../state/AppContext";

function FeedPage() {
  const { user, posts, addPost, toggleLike, addComment, deletePost } = useApp();
  const [showFeed, setShowFeed] = useState(true);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const visible = posts.filter(p =>
    (tab === "all" || p.author === user) &&
    (p.content + p.author).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <PostForm user={user} onAdd={addPost} />
      <div className="toolbar">
        <div className="row">
          <button className={tab === "all" ? "" : "btn-ghost"} onClick={() => setTab("all")}>Tất cả</button>
          <button className={tab === "mine" ? "" : "btn-ghost"} onClick={() => setTab("mine")}>Bài của tôi</button>
          <button className="btn-ghost" onClick={() => setShowFeed(s => !s)}>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}</button>
        </div>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm bài viết hoặc tác giả..." />
      </div>
      {showFeed && (
        <NewsFeed posts={visible} user={user} onLike={toggleLike} onDelete={deletePost} onComment={addComment} />
      )}
    </>
  );
}
export default FeedPage;
