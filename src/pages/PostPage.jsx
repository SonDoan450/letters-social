import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import { useApp } from "../state/AppContext";

function PostPage() {
  const { id } = useParams();
  const { user, posts, toggleLike, addComment, deletePost, editPost } = useApp();
  const post = posts.find(p => String(p.id) === id);
  return (
    <div className="narrow">
      {post
        ? <PostCard post={post} user={user} startOpen onLike={toggleLike} onDelete={deletePost} onComment={addComment} onEdit={editPost} />
        : <p className="card muted">Bài viết không tồn tại hoặc đã bị xóa.</p>}
      <Link to="/">← Về bảng tin</Link>
    </div>
  );
}
export default PostPage;
