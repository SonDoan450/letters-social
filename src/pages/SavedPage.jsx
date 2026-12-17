import NewsFeed from "../components/NewsFeed";
import { useApp } from "../state/AppContext";

function SavedPage() {
  const { user, posts, saved, toggleLike, addComment, deletePost, editPost } = useApp();
  const list = (saved?.[user] ?? []).map(id => posts.find(p => p.id === id)).filter(Boolean);
  return (
    <div className="narrow">
      <NewsFeed title="🔖 Bài viết đã lưu" posts={list} user={user}
        empty="Bạn chưa lưu bài viết nào. Bấm “🔖 Lưu” dưới mỗi bài để xem lại sau."
        onLike={toggleLike} onDelete={deletePost} onComment={addComment} onEdit={editPost} />
    </div>
  );
}
export default SavedPage;
