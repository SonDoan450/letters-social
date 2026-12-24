import { useEffect, useState } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, title = "Bảng tin", empty = "Chưa có bài viết nào. Hãy đăng bài đầu tiên!", pageSize = Infinity, ...handlers }) {
  console.log("Render NewsFeed");
  const [limit, setLimit] = useState(pageSize);

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  // Conditional rendering bang `if`: bang tin rong thi tra ve thong bao som (sau khi goi xong cac hook).
  if (posts.length === 0) {
    return (
      <section className="feed">
        <h2>{title} (0 bài viết)</h2>
        <p className="empty-feed">{empty}</p>
      </section>
    );
  }

  const shown = posts.slice(0, limit);
  const rest = posts.length - shown.length;

  return (
    <section className="feed">
      <h2>{title} ({posts.length} bài viết)</h2>
      {shown.map(post => <PostCard key={post.id} post={post} {...handlers} />)}
      {rest > 0 && (
        <button type="button" className="btn-ghost load-more" onClick={() => setLimit(l => l + pageSize)}>
          Tải thêm bài viết ({rest} bài còn lại)
        </button>
      )}
    </section>
  );
}
export default NewsFeed;
