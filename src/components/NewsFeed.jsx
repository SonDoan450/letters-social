import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, title = "Bảng tin", empty = "Chưa có bài viết nào phù hợp.", ...handlers }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed">
      <h2>{title} ({posts.length} bài viết)</h2>
      {posts.length === 0 && <p className="card muted">{empty}</p>}
      {posts.map(post => <PostCard key={post.id} post={post} {...handlers} />)}
    </section>
  );
}
export default NewsFeed;
