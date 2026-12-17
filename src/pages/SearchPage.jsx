import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import NewsFeed from "../components/NewsFeed";
import UserRow from "../components/UserRow";
import { useApp } from "../state/AppContext";
import { filterPosts } from "../utils/feed";
import { searchPeople, topTags } from "../utils/text";

function SearchPage() {
  const { user, posts, accounts, toggleLike, addComment, deletePost, editPost } = useApp();
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState("all");
  const q = params.get("q") ?? "";
  const hasQuery = q.trim().length > 0;

  const names = [...new Set([...accounts.map(a => a.name), ...posts.map(p => p.author)])];
  const people = hasQuery ? searchPeople(names, q) : [];
  const found = hasQuery ? filterPosts({ posts, tab: "all", user, following: [], query: q }) : [];
  const shownPeople = tab === "all" ? people.slice(0, 5) : people;

  return (
    <div className="narrow">
      <h2>🔍 Tìm kiếm</h2>
      <input className="big-search" autoFocus value={q} placeholder="Tìm người, bài viết hoặc #hashtag (gõ không dấu cũng được)..."
        onChange={e => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />

      {!hasQuery && (
        <div className="card">
          <h3>🔥 Hashtag nổi bật</h3>
          <div className="chips left">
            {topTags(posts, 8).map(([tag, n]) => (
              <Link key={tag} className="chip-link" to={`/search?q=${encodeURIComponent(tag)}`}>{tag} · {n}</Link>
            ))}
          </div>
          <p className="muted">Nhập từ khóa để tìm người dùng và bài viết.</p>
        </div>
      )}

      {hasQuery && (
        <>
          <div className="row wrap tabs">
            <button className={tab === "all" ? "" : "btn-ghost"} onClick={() => setTab("all")}>Tất cả</button>
            <button className={tab === "people" ? "" : "btn-ghost"} onClick={() => setTab("people")}>Mọi người ({people.length})</button>
            <button className={tab === "posts" ? "" : "btn-ghost"} onClick={() => setTab("posts")}>Bài viết ({found.length})</button>
          </div>

          {tab !== "posts" && (
            <section>
              <h3>Mọi người</h3>
              {shownPeople.length === 0 && <p className="card muted">Không tìm thấy người dùng nào.</p>}
              {shownPeople.map(n => <UserRow key={n} name={n} />)}
              {tab === "all" && people.length > 5 && (
                <button className="btn-ghost btn-sm" onClick={() => setTab("people")}>Xem tất cả {people.length} người</button>
              )}
            </section>
          )}

          {tab !== "people" && (
            <NewsFeed title="Bài viết" posts={found} user={user} empty="Không tìm thấy bài viết nào."
              onLike={toggleLike} onDelete={deletePost} onComment={addComment} onEdit={editPost} />
          )}
        </>
      )}
    </div>
  );
}
export default SearchPage;
