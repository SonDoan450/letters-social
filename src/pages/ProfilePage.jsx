import { Link, useParams } from "react-router-dom";
import Avatar from "../components/Avatar";
import NewsFeed from "../components/NewsFeed";
import { useApp } from "../state/AppContext";

function ProfilePage() {
  const { name } = useParams();
  const { user, posts, toggleLike, addComment, deletePost } = useApp();
  const mine = posts.filter(p => p.author === name);
  const likes = mine.reduce((sum, p) => sum + p.likedBy.length, 0);

  return (
    <>
      <div className="card profile-head">
        <Avatar name={name} />
        <div>
          <h2>{name}{name === user && " (bạn)"}</h2>
          <p className="muted">{mine.length} bài viết · {likes} lượt thích nhận được</p>
        </div>
      </div>
      <NewsFeed title={`Bài viết của ${name}`} posts={mine} user={user} onLike={toggleLike} onDelete={deletePost} onComment={addComment} />
      <Link to="/">← Về bảng tin</Link>
    </>
  );
}
export default ProfilePage;
